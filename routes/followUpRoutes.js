const express = require('express');
const router = express.Router();
const followUpController = require('../controllers/followUpController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { validateFollowUp } = require('../middleware/validationMiddleware');

// Get follow-ups by lead ID
router.get('/lead/:leadId', authenticateToken, followUpController.getFollowUpsByLeadId);

// Create follow-up
router.post('/lead/:leadId', authenticateToken, validateFollowUp, followUpController.createFollowUp);

// Update follow-up
router.put('/:id', authenticateToken, followUpController.updateFollowUp);

// Delete follow-up
router.delete('/:id', authenticateToken, followUpController.deleteFollowUp);

module.exports = router;