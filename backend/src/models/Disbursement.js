const BaseModel = require('./BaseModel');

// Columns that are safe to list. The receipt file itself (proof_data) is only read
// by findProof, so lists stay small.
const SUMMARY = `d.id, d.beneficiary_id, d.amount, d.institution_type, d.institution_name,
  d.institution_reference, d.paid_on, d.channel, d.proof_filename, d.proof_mime, d.proof_size,
  d.proof_sha256, d.proof_redacted, d.status, d.recorded_by, d.confirmed_by, d.confirmed_at,
  d.review_notes, d.created_at`;

class Disbursement extends BaseModel {
  constructor(db) {
    super(db, 'disbursements');
  }

  create(x) {
    return this.insert(
      ['beneficiary_id', 'amount', 'institution_type', 'institution_name', 'institution_reference', 'paid_on',
        'channel', 'proof_filename', 'proof_mime', 'proof_size', 'proof_sha256', 'proof_data', 'proof_redacted',
        'recorded_by'],
      [x.familyId, x.amount, x.institutionType, x.institutionName, x.institutionReference, x.paidOn,
        x.channel, x.proof.filename, x.proof.mime, x.proof.size, x.proof.sha256, x.proof.data, x.proofRedacted ? 1 : 0,
        x.recordedBy]
    );
  }

  findSummary(id) {
    return this.db.get(`SELECT ${SUMMARY}, b.sector, b.family_code FROM disbursements d
      JOIN beneficiaries b ON b.id = d.beneficiary_id WHERE d.id = ?`, [id]);
  }

  findProof(id) {
    return this.db.get(`SELECT d.id, d.beneficiary_id, d.status, d.proof_filename, d.proof_mime, d.proof_data,
      d.proof_redacted, b.sector FROM disbursements d JOIN beneficiaries b ON b.id = d.beneficiary_id WHERE d.id = ?`, [id]);
  }

  // Money already paid out or waiting for a second check. Rejected records don't count.
  async committedForFamily(familyId) {
    const row = await this.db.get(
      `SELECT COALESCE(SUM(amount), 0) AS total FROM disbursements
       WHERE beneficiary_id = ? AND status IN ('recorded', 'confirmed')`,
      [familyId]
    );
    return Number(row.total);
  }

  // sector = null returns every sector (admin view)
  listQueue(sector) {
    return this.db.all(
      `SELECT ${SUMMARY}, b.family_code, b.sector, b.support_type, r.name AS recorded_by_name, c.name AS confirmed_by_name
       FROM disbursements d
       JOIN beneficiaries b ON b.id = d.beneficiary_id
       LEFT JOIN users r ON r.id = d.recorded_by
       LEFT JOIN users c ON c.id = d.confirmed_by
       WHERE (? IS NULL OR lower(b.sector) = lower(?))
       ORDER BY CASE d.status WHEN 'recorded' THEN 0 ELSE 1 END, d.created_at DESC, d.id DESC`,
      [sector, sector]
    );
  }

  // Confirmed payments for one family, shown to donors who gave to it
  listConfirmedForFamily(familyId) {
    return this.db.all(
      `SELECT ${SUMMARY} FROM disbursements d
       WHERE d.beneficiary_id = ? AND d.status = 'confirmed' ORDER BY d.paid_on, d.id`,
      [familyId]
    );
  }

  saveDecision({ id, status, reviewerId, notes }) {
    return this.db.run(
      `UPDATE disbursements
       SET status = ?, confirmed_by = ?, confirmed_at = CURRENT_TIMESTAMP, review_notes = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ? AND status = 'recorded'`,
      [status, reviewerId, notes || null, id]
    );
  }

  listForExport() {
    return this.db.all(`
      SELECT d.id, b.family_code, b.sector, d.amount, d.institution_type, d.institution_name,
             d.institution_reference, d.paid_on, d.channel, d.status, d.proof_sha256,
             r.name AS recorded_by, c.name AS confirmed_by, d.confirmed_at, d.review_notes, d.created_at
      FROM disbursements d
      JOIN beneficiaries b ON b.id = d.beneficiary_id
      LEFT JOIN users r ON r.id = d.recorded_by
      LEFT JOIN users c ON c.id = d.confirmed_by
      ORDER BY d.created_at DESC`);
  }
}

// SQL for a family's confirmed payout total, used in family and donation lists
Disbursement.CONFIRMED = `COALESCE((SELECT SUM(x.amount) FROM disbursements x
  WHERE x.beneficiary_id = b.id AND x.status = 'confirmed'), 0)`;

module.exports = Disbursement;
