const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { validateLead } = require('../middleware/validationMiddleware');

// Get all leads
router.get('/', authenticateToken, leadController.getAllLeads);

// Get lead by mobile
router.get('/mobile/:mobile', authenticateToken, leadController.getLeadByMobile);

// Create lead
router.post('/', authenticateToken, validateLead, leadController.createLead);

// Update lead
router.put('/:id', authenticateToken, leadController.updateLead);

// Delete lead
router.delete('/:id', authenticateToken, leadController.deleteLead);

// Get lead statistics
router.get('/stats', authenticateToken, leadController.getLeadStats);

module.exports = router;