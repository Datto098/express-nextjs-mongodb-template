const express = require('express');
const router = express.Router();
const authRouter = require('./auth');
const healthRouter = require('./health');

// Public routes — no token required
router.use('/auth', authRouter);
router.use('/health', healthRouter);

module.exports = router;
