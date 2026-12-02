const NEED_TYPES = ['health', 'education'];

const NEED_LABELS = {
  health: 'Health insurance (Mutuelle de Santé)',
  education: 'School fees',
};

const ROLES = { DONOR: 'donor', LEADER: 'leader', ADMIN: 'admin' };

const PAYMENT_METHODS = ['mobile_money', 'credit_card'];
const MIN_DONATION = 100;
const NEED_AMOUNT = { min: 1000, max: 5000000 };
const CURRENCY = 'RWF';

// Where funded money goes, and the evidence we accept for it
const INSTITUTION_FOR_NEED = { education: 'school', health: 'health_office' };
const INSTITUTION_LABELS = { school: 'School', health_office: 'Mutuelle de Santé office' };
const DISBURSEMENT_CHANNELS = ['bank_transfer', 'mobile_money_merchant', 'sacco', 'cash_with_receipt'];
const PROOF = {
  maxBytes: 2 * 1024 * 1024,
  mimes: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'],
};

module.exports = {
  NEED_TYPES, NEED_LABELS, ROLES, PAYMENT_METHODS, MIN_DONATION, NEED_AMOUNT, CURRENCY,
  INSTITUTION_FOR_NEED, INSTITUTION_LABELS, DISBURSEMENT_CHANNELS, PROOF,
};
