const { describe, test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startServer, seed } = require('../helpers/server');

// A tiny but valid PDF and PNG, enough to pass the file-signature check
const PDF = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF').toString('base64');
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]).toString('base64');
const today = new Date().toISOString().slice(0, 10);

const payment = (familyId, overrides = {}) => ({
  familyId,
  amount: 20000,
  institutionName: 'GS Kigeme',
  institutionReference: 'SCH-2026-0412',
  paidOn: today,
  channel: 'bank_transfer',
  proofRedacted: true,
  proof: { filename: 'receipt.pdf', mime: 'application/pdf', data: PDF },
  ...overrides,
});

describe('paying schools and health offices (disbursement)', () => {
  let t;
  let s;

  // Fund the seeded family in full (20,000 RWF) through the fake gateway
  async function fund(amount) {
    const created = await t.call('POST', '/donations/create', {
      token: s.donor, body: { familyId: s.familyId, amount, paymentMethod: 'credit_card' },
    });
    const ref = created.body.donation.txRef;
    await t.call('GET', `/payments/flutterwave/callback?status=successful&tx_ref=${ref}&transaction_id=99${Date.now()}`);
    return ref;
  }

  before(async () => { t = await startServer(); s = await seed(t); });
  after(() => t.stop());

  test('nothing can be paid out before donors have given', async () => {
    const res = await t.call('POST', '/disbursements', { token: s.admin, body: payment(s.familyId) });
    assert.equal(res.status, 400);
    assert.match(res.body.message, /no donated money/);
  });

  test('donors cannot record payments', async () => {
    const res = await t.call('POST', '/disbursements', { token: s.donor, body: payment(s.familyId) });
    assert.equal(res.status, 403);
  });

  test('a receipt that is not really a PDF is refused', async () => {
    await fund(20000);
    const fake = Buffer.from('MZ this is not a pdf').toString('base64');
    const res = await t.call('POST', '/disbursements', {
      token: s.admin, body: payment(s.familyId, { proof: { filename: 'r.pdf', mime: 'application/pdf', data: fake } }),
    });
    assert.equal(res.status, 400);
    assert.match(res.body.message, /does not match/);
  });

  test('cannot pay out more than was donated', async () => {
    const res = await t.call('POST', '/disbursements', { token: s.admin, body: payment(s.familyId, { amount: 25000 }) });
    assert.equal(res.status, 400);
    assert.match(res.body.message, /20,000 RWF/);
  });

  test('a leader from another sector cannot record a payment', async () => {
    const res = await t.call('POST', '/disbursements', { token: s.outsider, body: payment(s.familyId) });
    assert.equal(res.status, 403);
  });

  let recordId;

  test('a leader records the payment with the school receipt', async () => {
    const res = await t.call('POST', '/disbursements', { token: s.leader1, body: payment(s.familyId, { amount: 15000 }) });
    assert.equal(res.status, 201);
    assert.equal(res.body.disbursement.status, 'recorded');
    recordId = res.body.disbursement.id;

    const queue = await t.call('GET', '/disbursements/queue', { token: s.leader2 });
    const row = queue.body.data.find((d) => d.id === recordId);
    assert.equal(row.institutionName, 'GS Kigeme');
    assert.equal(row.proof.sha256.length, 64);
    assert.equal(row.proof.data, undefined, 'the file itself is never in the list');
  });

  test('the recorded amount is reserved, so it cannot be paid twice', async () => {
    const payable = await t.call('GET', '/disbursements/payable', { token: s.leader2 });
    const fam = payable.body.data.find((f) => f.id === s.familyId);
    assert.equal(fam.available, 5000);
  });

  test('the person who recorded a payment cannot confirm it', async () => {
    const res = await t.call('POST', `/disbursements/${recordId}/review`, { token: s.leader1, body: { decision: 'confirm' } });
    assert.equal(res.status, 403);
  });

  test('donors do not see unconfirmed payments or their files', async () => {
    const proof = await t.call('GET', `/disbursements/${recordId}/proof`, { token: s.donor, raw: true });
    assert.equal(proof.status, 403);
    const fams = await t.call('GET', '/families/verified');
    assert.equal(fams.body.data.find((f) => f.id === s.familyId).paidToInstitution, 0);
  });

  test('a second leader confirms it and donors can then follow it', async () => {
    const res = await t.call('POST', `/disbursements/${recordId}/review`, { token: s.leader2, body: { decision: 'confirm', notes: 'Called the school bursar' } });
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'confirmed');

    const fams = await t.call('GET', '/families/verified');
    assert.equal(fams.body.data.find((f) => f.id === s.familyId).paidToInstitution, 15000);

    const history = await t.call('GET', `/donations/user/${s.donorId}`, { token: s.donor });
    const d = history.body.data.find((x) => x.status === 'completed');
    assert.equal(d.payout.stage, 'partly_paid');
    assert.equal(d.payout.paidToInstitution, 15000);

    const receipt = await t.call('GET', `/donations/receipt/${d.transaction_id}`, { token: s.donor });
    assert.equal(receipt.body.receipt.payouts.length, 1);
    assert.equal(receipt.body.receipt.payouts[0].institutionReference, 'SCH-2026-0412');

    const proof = await t.call('GET', `/disbursements/${recordId}/proof`, { token: s.donor, raw: true });
    assert.equal(proof.status, 200);
    assert.equal(proof.headers.get('content-type'), 'application/pdf');
    assert.equal(proof.headers.get('x-content-type-options'), 'nosniff');
  });

  test('a confirmed record cannot be reviewed again', async () => {
    const res = await t.call('POST', `/disbursements/${recordId}/review`, { token: s.admin, body: { decision: 'reject', notes: 'changed my mind' } });
    assert.equal(res.status, 400);
  });

  test('an unredacted receipt stays with leaders and the admin', async () => {
    const rec = await t.call('POST', '/disbursements', {
      token: s.admin,
      body: payment(s.familyId, { amount: 5000, proofRedacted: false, institutionReference: 'SCH-2026-0413',
        proof: { filename: 'r.png', mime: 'image/png', data: PNG } }),
    });
    assert.equal(rec.status, 201);
    await t.call('POST', `/disbursements/${rec.body.disbursement.id}/review`, { token: s.leader1, body: { decision: 'confirm' } });

    const donorView = await t.call('GET', `/disbursements/${rec.body.disbursement.id}/proof`, { token: s.donor, raw: true });
    assert.equal(donorView.status, 403);
    const leaderView = await t.call('GET', `/disbursements/${rec.body.disbursement.id}/proof`, { token: s.leader2, raw: true });
    assert.equal(leaderView.status, 200);

    const history = await t.call('GET', `/donations/user/${s.donorId}`, { token: s.donor });
    assert.equal(history.body.data.find((x) => x.status === 'completed').payout.stage, 'paid');
  });

  test('the report and audit log show money paid to institutions', async () => {
    const report = await t.call('GET', '/admin/reports/summary', { token: s.admin });
    assert.equal(report.body.data.paidToInstitutions, 20000);
    assert.equal(report.body.data.notYetPaidOut, 0);

    const audit = await t.call('GET', '/admin/audit-logs', { token: s.admin });
    const actions = audit.body.data.map((a) => a.action);
    assert.ok(actions.includes('disbursement_recorded'));
    assert.ok(actions.includes('disbursement_confirmed'));
  });

  test('disbursements can be exported for the auditor', async () => {
    const res = await t.call('GET', '/admin/export/disbursements.csv', { token: s.admin, raw: true });
    assert.equal(res.status, 200);
    const text = await res.text();
    assert.match(text, /institution_reference/);
    assert.match(text, /SCH-2026-0412/);
  });
});

describe('public settings and request limits', () => {
  let t;
  before(async () => { t = await startServer(); });
  after(() => t.stop());

  test('the site says when payments are in test mode', async () => {
    const res = await t.call('GET', '/public/config');
    assert.equal(res.status, 200);
    assert.equal(res.body.data.paymentsTestMode, true);
    assert.deepEqual(res.body.data.languages, ['en', 'rw']);
  });

  test('API responses carry rate-limit headers', async () => {
    const res = await t.call('GET', '/public/health');
    assert.ok(res.headers.get('ratelimit-limit') || res.headers.get('ratelimit'), 'rate-limit header present');
  });
});
