const router = require('express').Router();
const payouts = require('../controllers/disbursementController');
const { authenticate, requireLeader } = require('../middlewares/auth');
const { uploadLimiter } = require('../middlewares/security');

// Recording and confirming payments to schools and health offices
router.post('/', authenticate, requireLeader, uploadLimiter, payouts.record);
router.get('/queue', authenticate, requireLeader, payouts.queue);
router.get('/payable', authenticate, requireLeader, payouts.payable);
router.post('/:id/review', authenticate, requireLeader, payouts.review);

// Leaders, the admin, and donors who gave to the family (once confirmed and redacted)
router.get('/:id/proof', authenticate, payouts.proof);

module.exports = router;
