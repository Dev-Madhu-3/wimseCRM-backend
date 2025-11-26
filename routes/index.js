const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const leadRoutes = require('./leadRoutes');
const followUpRoutes = require('./followUpRoutes');

// API routes
router.use('/auth', authRoutes);
router.use('/leads', leadRoutes);
router.use('/followups', followUpRoutes);

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

module.exports = router;