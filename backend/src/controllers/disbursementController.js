const { payouts } = require('../services');
const asyncHandler = require('../utils/asyncHandler');

exports.record = asyncHandler(async (req, res) => {
  const result = await payouts.record(req.user, req.body);
  res.status(201).json({ success: true, message: `Payment for ${result.familyCode} recorded. A second person must now confirm it.`, disbursement: result });
});

exports.queue = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await payouts.listQueue(req.user) });
});

exports.payable = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await payouts.listPayable(req.user) });
});

exports.review = asyncHandler(async (req, res) => {
  const { status, familyCode } = await payouts.review(req.user, req.params.id, req.body);
  res.json({ success: true, message: `Payment for ${familyCode} ${status}`, status });
});

// Sent inline so it opens in the browser; nosniff stops it being run as anything else
exports.proof = asyncHandler(async (req, res) => {
  const file = await payouts.getProof(req.user, req.params.id);
  res.setHeader('Content-Type', file.mime);
  res.setHeader('Content-Disposition', `inline; filename="${file.filename.replace(/"/g, '')}"`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'private, no-store');
  res.send(file.bytes);
});
