const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const env = require('../config/env');

const securityHeaders = helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      'script-src': ["'self'"],
      'style-src': ["'self'", 'https:', "'unsafe-inline'"],
      'font-src': ["'self'", 'https:', 'data:'],
      'img-src': ["'self'", 'data:', 'blob:', 'https:'],
      'connect-src': ["'self'", 'https:'],
      'frame-src': ["'self'", 'blob:'],
    },
  },
  crossOriginEmbedderPolicy: false,
});

const limiter = (windowMs, max, message, keyGenerator) => rateLimit({
  windowMs,
  max,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message },
  ...(keyGenerator ? { keyGenerator } : {}),
});

const MINUTE = 60 * 1000;

// Every API call, per IP address: stops scraping and floods of requests
const apiLimiter = limiter(15 * MINUTE, env.rateLimits.api, 'Too many requests. Please slow down and try again in a few minutes.');

// Slows down password guessing on login, sign-up and reset
const authLimiter = limiter(15 * MINUTE, env.authRateLimit, 'Too many attempts. Please wait a few minutes and try again.');

// Per logged-in donor: stops someone opening hundreds of pending payments
const byUser = (req) => `user-${req.user ? req.user.id : req.ip}`;
const donationLimiter = limiter(60 * MINUTE, env.rateLimits.donations, 'Too many donation attempts in one hour. Please try again later.', byUser);

// Per user: receipt uploads are large, so they get their own limit
const uploadLimiter = limiter(60 * MINUTE, env.rateLimits.uploads, 'Too many uploads in one hour. Please try again later.', byUser);

module.exports = { securityHeaders, apiLimiter, authLimiter, donationLimiter, uploadLimiter };
