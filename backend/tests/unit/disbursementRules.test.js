const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { readProof, readDisbursement, checkCanRecord, readReview, checkCanReview } = require('../../src/utils/disbursementRules');
const DonationService = require('../../src/services/DonationService');

const PDF = Buffer.from('%PDF-1.4 test').toString('base64');
const JPG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]).toString('base64');
const leader = { id: 7, role: 'leader', sector: 'Gasaka' };
const admin = { id: 1, is_admin: 1 };
const family = { id: 3, verification_status: 'approved', sector: 'Gasaka', support_type: 'health', funded: 30000 };

const input = (o = {}) => ({
  familyId: 3, amount: 10000, institutionName: 'Kigeme Health Centre', institutionReference: 'MUT-889',
  paidOn: '2026-11-20', channel: 'mobile_money_merchant', proof: { filename: 'r.pdf', mime: 'application/pdf', data: PDF }, ...o,
});

describe('receipt files', () => {
  test('accepts a real PDF and JPG and fingerprints them', () => {
    const p = readProof({ filename: 'r.pdf', mime: 'application/pdf', data: PDF });
    assert.equal(p.sha256.length, 64);
    assert.equal(readProof({ filename: 'x.jpg', mime: 'image/jpeg', data: `data:image/jpeg;base64,${JPG}` }).mime, 'image/jpeg');
  });
  test('rejects other types, wrong signatures and big files', () => {
    assert.throws(() => readProof({ mime: 'text/html', data: PDF }), /PDF, JPG/);
    assert.throws(() => readProof({ mime: 'image/png', data: PDF }), /does not match/);
    const big = Buffer.concat([Buffer.from('%PDF'), Buffer.alloc(2 * 1024 * 1024)]).toString('base64');
    assert.throws(() => readProof({ mime: 'application/pdf', data: big }), /2 MB/);
  });
  test('cleans the file name', () => {
    assert.equal(readProof({ filename: '../../etc/pass<wd>.pdf', mime: 'application/pdf', data: PDF }).filename, '.._.._etc_pass_wd_.pdf');
  });
});

describe('recording a payment', () => {
  test('needs the institution, its reference, a channel and a past date', () => {
    assert.throws(() => readDisbursement(input({ institutionName: '' })), /school or health office/);
    assert.throws(() => readDisbursement(input({ institutionReference: '' })), /reference number/);
    assert.throws(() => readDisbursement(input({ channel: 'crypto' })), /how the institution was paid/);
    assert.throws(() => readDisbursement(input({ paidOn: '20/11/2026' })), /YYYY-MM-DD/);
    assert.throws(() => readDisbursement(input({ paidOn: '2999-01-01' })), /future/);
    assert.equal(readDisbursement(input()).amount, 10000);
  });
  test('only up to what donors gave, minus what is already paid out', () => {
    assert.equal(checkCanRecord(family, leader, 10000, 15000).institutionType, 'health_office');
    assert.throws(() => checkCanRecord(family, leader, 20000, 15000), /15,000 RWF/);
    assert.throws(() => checkCanRecord(family, leader, 1, 30000), /no donated money/);
    assert.throws(() => checkCanRecord({ ...family, verification_status: 'pending' }, admin, 1, 0), /verified families/);
    assert.throws(() => checkCanRecord(family, { ...leader, sector: 'Kitabi' }, 1, 0), /own sector/);
  });
});

describe('confirming a payment', () => {
  const record = { status: 'recorded', recorded_by: 7, sector: 'Gasaka' };
  test('a rejection needs a reason', () => {
    assert.throws(() => readReview({ decision: 'reject' }), /reason/);
    assert.throws(() => readReview({ decision: 'maybe' }), /confirm or reject/);
    assert.equal(readReview({ decision: 'confirm' }).decision, 'confirm');
  });
  test('two different people, same sector, and only once', () => {
    assert.throws(() => checkCanReview(record, leader), /Someone else/);
    assert.throws(() => checkCanReview(record, { id: 8, role: 'leader', sector: 'Kitabi' }), /own sector/);
    assert.doesNotThrow(() => checkCanReview(record, { id: 8, role: 'leader', sector: 'Gasaka' }));
    assert.doesNotThrow(() => checkCanReview(record, admin));
    assert.throws(() => checkCanReview({ ...record, status: 'confirmed' }, admin), /already confirmed/);
  });
});

describe('where the money is (payout stage)', () => {
  test('raising, awaiting payout, partly paid, paid', () => {
    assert.equal(DonationService.payoutStage(20000, 5000, 0).stage, 'raising');
    assert.equal(DonationService.payoutStage(20000, 20000, 0).stage, 'awaiting_payout');
    assert.equal(DonationService.payoutStage(20000, 20000, 15000).stage, 'partly_paid');
    assert.equal(DonationService.payoutStage(20000, 20000, 20000).stage, 'paid');
  });
});
