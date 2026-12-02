const { INSTITUTION_LABELS, NEED_LABELS } = require('../config/constants');
const { readDisbursement, checkCanRecord, readReview, checkCanReview } = require('../utils/disbursementRules');
const { NotFoundError, ForbiddenError } = require('../utils/AppError');

// Turns a stored row into what the browser gets. Never includes the file itself.
const view = (d) => ({
  id: d.id,
  familyId: d.beneficiary_id,
  familyCode: d.family_code,
  sector: d.sector,
  amount: d.amount,
  institutionType: d.institution_type,
  institutionLabel: INSTITUTION_LABELS[d.institution_type],
  institutionName: d.institution_name,
  institutionReference: d.institution_reference,
  paidOn: d.paid_on,
  channel: d.channel,
  proof: { filename: d.proof_filename, mime: d.proof_mime, size: d.proof_size, sha256: d.proof_sha256, redacted: !!d.proof_redacted },
  status: d.status,
  recordedBy: d.recorded_by,
  recordedByName: d.recorded_by_name,
  confirmedByName: d.confirmed_by_name,
  confirmedAt: d.confirmed_at,
  reviewNotes: d.review_notes,
  needLabel: d.support_type ? NEED_LABELS[d.support_type] : undefined,
  createdAt: d.created_at,
});

class DisbursementService {
  constructor({ disbursements, families, donations, audit }) {
    this.disbursements = disbursements;
    this.families = families;
    this.donations = donations;
    this.audit = audit;
  }

  async record(user, body) {
    const x = readDisbursement(body);
    const family = await this.families.findWithFunding(x.familyId);
    const committed = family ? await this.disbursements.committedForFamily(family.id) : 0;
    const { institutionType } = checkCanRecord(family, user, x.amount, committed);

    const id = await this.disbursements.create({ ...x, institutionType, recordedBy: user.id });
    await this.audit.add(user.id, 'disbursement_recorded', 'disbursements', id, {
      family: family.family_code, amount: x.amount, institution: x.institutionName,
      reference: x.institutionReference, sha256: x.proof.sha256,
    });
    return { id, status: 'recorded', familyCode: family.family_code };
  }

  async listQueue(user) {
    const rows = await this.disbursements.listQueue(user.is_admin ? null : user.sector || '__none__');
    return rows.map(view);
  }

  // Approved families in the user's sector that still have donated money to pay out
  async listPayable(user) {
    const sector = user.is_admin ? null : user.sector || '__none__';
    const families = (await this.families.listQueue(sector)).filter((f) => f.verification_status === 'approved');
    const result = [];
    for (const f of families) {
      const committed = await this.disbursements.committedForFamily(f.id);
      const available = Number(f.funded) - committed;
      if (available > 0) {
        result.push({
          id: f.id, familyCode: f.family_code, sector: f.sector, needType: f.support_type,
          needLabel: NEED_LABELS[f.support_type], needAmount: f.need_amount, funded: Number(f.funded), available,
        });
      }
    }
    return result;
  }

  async review(user, id, body) {
    const { decision, notes } = readReview(body);
    const record = await this.disbursements.findSummary(Number(id));
    if (!record) throw new NotFoundError('Payment record not found');
    checkCanReview(record, user);

    const status = decision === 'confirm' ? 'confirmed' : 'rejected';
    await this.disbursements.saveDecision({ id: record.id, status, reviewerId: user.id, notes });
    await this.audit.add(user.id, `disbursement_${status}`, 'disbursements', record.id, {
      family: record.family_code, amount: record.amount, notes,
    });
    return { status, familyCode: record.family_code };
  }

  // Leaders of the sector and the admin always see the file. A donor who gave to the
  // family sees it only once it is confirmed and the leader marked it as redacted
  // (names and other personal details covered).
  async getProof(user, id) {
    const row = await this.disbursements.findProof(Number(id));
    if (!row) throw new NotFoundError('Receipt not found');

    const isReviewer = user.is_admin
      || (user.role === 'leader' && String(user.sector || '').toLowerCase() === String(row.sector).toLowerCase());
    if (!isReviewer) {
      const gave = await this.donations.userGaveToFamily(user.id, row.beneficiary_id);
      if (!gave || row.status !== 'confirmed' || !row.proof_redacted) throw new ForbiddenError('This receipt is not shared with you');
    }
    return { filename: row.proof_filename, mime: row.proof_mime, bytes: Buffer.from(row.proof_data, 'base64') };
  }

  // What a donor or the public sees about one family's payouts
  async confirmedForFamily(familyId) {
    const rows = await this.disbursements.listConfirmedForFamily(familyId);
    return rows.map((d) => ({
      id: d.id,
      amount: d.amount,
      institutionLabel: INSTITUTION_LABELS[d.institution_type],
      institutionName: d.institution_name,
      institutionReference: d.institution_reference,
      paidOn: d.paid_on,
      confirmedAt: d.confirmed_at,
      proofSha256: d.proof_sha256,
      proofShared: !!d.proof_redacted,
    }));
  }
}

module.exports = DisbursementService;
