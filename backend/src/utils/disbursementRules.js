const crypto = require('crypto');
const { ValidationError, ForbiddenError } = require('./AppError');
const { INSTITUTION_FOR_NEED, DISBURSEMENT_CHANNELS, PROOF } = require('../config/constants');
const { clean, parseAmount } = require('./validators');

// File signatures, so a renamed .exe can't pass as a receipt
const MAGIC = {
  'application/pdf': (b) => b.subarray(0, 4).toString('latin1') === '%PDF',
  'image/jpeg': (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  'image/png': (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  'image/webp': (b) => b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP',
};

// The receipt arrives as base64 in the JSON body: { filename, mime, data }
function readProof(raw) {
  const p = raw || {};
  const mime = String(p.mime || '').toLowerCase();
  if (!PROOF.mimes.includes(mime)) throw new ValidationError('Attach the receipt as a PDF, JPG, PNG or WEBP file');

  const base64 = String(p.data || '').replace(/^data:[^;]+;base64,/, '');
  if (!base64 || !/^[A-Za-z0-9+/=\s]+$/.test(base64)) throw new ValidationError('The receipt file could not be read');
  const bytes = Buffer.from(base64, 'base64');
  if (bytes.length === 0) throw new ValidationError('The receipt file is empty');
  if (bytes.length > PROOF.maxBytes) throw new ValidationError('The receipt file must be 2 MB or smaller');
  if (!MAGIC[mime](bytes)) throw new ValidationError('The receipt file does not match its type');

  const filename = clean(p.filename, 120).replace(/[^\w.\- ]/g, '_') || 'receipt';
  return {
    filename,
    mime,
    size: bytes.length,
    sha256: crypto.createHash('sha256').update(bytes).digest('hex'),
    data: bytes.toString('base64'),
  };
}

function readDisbursement(body) {
  const b = body || {};
  const x = {
    familyId: Number(b.familyId),
    amount: Math.floor(parseAmount(b.amount)),
    institutionName: clean(b.institutionName, 160),
    institutionReference: clean(b.institutionReference, 80),
    paidOn: clean(b.paidOn, 10),
    channel: String(b.channel || ''),
    proofRedacted: b.proofRedacted === true || b.proofRedacted === 'true',
  };

  if (!Number.isInteger(x.familyId) || x.familyId <= 0) throw new ValidationError('Choose the family this payment was for');
  if (!Number.isFinite(x.amount) || x.amount <= 0) throw new ValidationError('Enter the amount paid to the institution');
  if (x.institutionName.length < 3) throw new ValidationError('Enter the name of the school or health office');
  if (x.institutionReference.length < 3) throw new ValidationError("Enter the institution's receipt or reference number");
  if (!DISBURSEMENT_CHANNELS.includes(x.channel)) throw new ValidationError('Choose how the institution was paid');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(x.paidOn) || Number.isNaN(Date.parse(x.paidOn))) {
    throw new ValidationError('Enter the payment date as YYYY-MM-DD');
  }
  if (new Date(x.paidOn) > new Date()) throw new ValidationError('The payment date cannot be in the future');

  x.proof = readProof(b.proof);
  return x;
}

// Only money that donors actually gave, minus what is already paid out, can be paid out
function checkCanRecord(family, user, amount, alreadyCommitted) {
  if (!family || family.verification_status !== 'approved') throw new ValidationError('Payments can only be recorded for verified families');
  if (!user.is_admin && String(family.sector).toLowerCase() !== String(user.sector || '').toLowerCase()) {
    throw new ForbiddenError('You can only record payments for families in your own sector');
  }
  const available = Number(family.funded || 0) - alreadyCommitted;
  if (available <= 0) throw new ValidationError('There is no donated money left to pay out for this family');
  if (amount > available) {
    throw new ValidationError(`Only ${available.toLocaleString('en-US')} RWF of donations is left to pay out for this family`);
  }
  return { institutionType: INSTITUTION_FOR_NEED[family.support_type], available };
}

function readReview(body) {
  const decision = String((body && body.decision) || '');
  const notes = clean(body && body.notes, 500);
  if (!['confirm', 'reject'].includes(decision)) throw new ValidationError('Decision must be confirm or reject');
  if (decision === 'reject' && notes.length < 5) throw new ValidationError('Give a reason for rejecting this payment record');
  return { decision, notes };
}

// The same two-person rule as for families: whoever recorded a payment can't confirm it
function checkCanReview(record, user) {
  if (record.status !== 'recorded') throw new ValidationError(`This payment record is already ${record.status}`);
  if (Number(record.recorded_by) === Number(user.id)) {
    throw new ForbiddenError('Someone else has to confirm a payment you recorded');
  }
  if (user.is_admin) return;
  if (String(record.sector).toLowerCase() !== String(user.sector || '').toLowerCase()) {
    throw new ForbiddenError('You can only confirm payments for families in your own sector');
  }
}

module.exports = { readProof, readDisbursement, checkCanRecord, readReview, checkCanReview };
