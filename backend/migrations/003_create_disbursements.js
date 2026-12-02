// Disbursements: the step after a donation. When a family's need is funded, the
// administrator pays the school or the Mutuelle de Santé office and records the
// payment here with the institution's receipt. A second person (another leader in
// the sector or the admin) must confirm it before donors see it as "paid".
//
// The receipt file is kept in the database itself (base64 text) so it survives
// restarts on hosts without a persistent disk, such as Render's free plan.

exports.up = async (db) => {
  await db.run(`CREATE TABLE IF NOT EXISTS disbursements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    beneficiary_id INTEGER NOT NULL REFERENCES beneficiaries(id),
    amount INTEGER NOT NULL,
    institution_type TEXT NOT NULL,
    institution_name TEXT NOT NULL,
    institution_reference TEXT NOT NULL,
    paid_on DATE NOT NULL,
    channel TEXT NOT NULL,
    proof_filename TEXT NOT NULL,
    proof_mime TEXT NOT NULL,
    proof_size INTEGER NOT NULL,
    proof_sha256 TEXT NOT NULL,
    proof_data TEXT NOT NULL,
    proof_redacted INTEGER DEFAULT 0,
    status TEXT DEFAULT 'recorded',
    recorded_by INTEGER NOT NULL REFERENCES users(id),
    confirmed_by INTEGER REFERENCES users(id),
    confirmed_at DATETIME,
    review_notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  await db.run('CREATE INDEX IF NOT EXISTS idx_disbursements_family_status ON disbursements(beneficiary_id, status)');
  await db.run('CREATE INDEX IF NOT EXISTS idx_disbursements_status ON disbursements(status)');
};
