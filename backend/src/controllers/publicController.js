const { reports } = require('../services');
const env = require('../config/env');
const asyncHandler = require('../utils/asyncHandler');

exports.impact = asyncHandler(async (req, res) => {
  res.set('Cache-Control', 'public, max-age=30');
  res.json({ success: true, data: await reports.publicImpact() });
});

exports.health = (req, res) => {
  res.json({ success: true, message: 'API is running', time: new Date().toISOString() });
};

// What the browser needs to know before showing payment screens
exports.config = (req, res) => {
  res.set('Cache-Control', 'public, max-age=300');
  res.json({ success: true, data: { paymentsTestMode: env.flutterwave.testMode, languages: ['en', 'rw'] } });
};
