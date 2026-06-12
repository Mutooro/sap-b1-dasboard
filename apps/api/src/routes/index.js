const express = require('express');
const router = express.Router();

const { authenticate } = require('../middleware/auth');
const { ensureB1Session } = require('../middleware/b1Session');
const { apiLimiter } = require('../middleware/rateLimiter');

// Apply global middleware
router.use(apiLimiter);
router.use(authenticate);
router.use(ensureB1Session);

// Route modules
router.use('/dashboard', require('./dashboard'));
router.use('/orders', require('./orders'));
router.use('/customers', require('./customers'));
router.use('/items', require('./items'));
router.use('/reports', require('./reports'));
router.use('/financials', require('./financials'));

module.exports = router;
