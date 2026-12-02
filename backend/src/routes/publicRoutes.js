const router = require('express').Router();
const pub = require('../controllers/publicController');

router.get('/impact', pub.impact);
router.get('/health', pub.health);
router.get('/config', pub.config);

module.exports = router;
