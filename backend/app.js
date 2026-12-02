const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const compression = require('compression');
const path = require('path');
const env = require('./src/config/env');
const routes = require('./src/routes');
const { securityHeaders, apiLimiter } = require('./src/middlewares/security');
const { notFoundHandler, errorHandler } = require('./src/middlewares/errorHandler');

const app = express();
const pages = ['login', 'signup', 'impact', 'receipt', 'reset-password', 'privacy', 'terms'];

app.set('trust proxy', 1);
app.use(securityHeaders);
app.use(compression());
app.use(cors());
// Receipt uploads carry a file of up to 2 MB as base64; everything else stays small
app.use('/api/disbursements', express.json({ limit: '3mb' }));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true }));
if (env.nodeEnv !== 'test') app.use(morgan('dev'));

app.use('/api', apiLimiter, routes);

// Frontend: serve the static files and allow /login instead of /login.html.
// CSS, JS, icons and photos are cached for a day; HTML is always checked again.
app.use(express.static(env.frontendDir, {
  maxAge: env.nodeEnv === 'production' ? '1d' : 0,
  setHeaders: (res, file) => { if (file.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache'); },
}));
pages.forEach((page) => {
  app.get(`/${page}`, (req, res) => res.sendFile(path.join(env.frontendDir, `${page}.html`)));
});

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
