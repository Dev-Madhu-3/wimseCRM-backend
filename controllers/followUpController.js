const { FollowUp, Lead } = require('../models');

// Get all follow-ups for a lead
exports.getFollowUpsByLeadId = async (req, res) => {
  try {
    const { leadId } = req.params;
    
    const followUps = await FollowUp.findAll({
      where: { leadId },
      order: [['date', 'DESC'], ['time', 'DESC']]
    });
    
    res.status(200).json({ followUps });
  } catch (error) {
    console.error('Get follow-ups by lead ID error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new follow-up
exports.createFollowUp = async (req, res) => {
  try {
    const { leadId } = req.params;
    const { date, time, followedBy, feedback, status, nextFollowUpDate, nextFollowUpTime } = req.body;
    
    // Check if lead exists
    const lead = await Lead.findByPk(leadId);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    const followUp = await FollowUp.create({
      date,
      time,
      followedBy,
      feedback,
      status,
      nextFollowUpDate,
      nextFollowUpTime,
      leadId
    });
    
    // Update lead status based on follow-up status
    if (status === 'converted') {
      await lead.update({ status: 'converted' });
    } else if (status === 'closed') {
      await lead.update({ status: 'closed' });
    } else if (lead.status === 'new') {
      await lead.update({ status: 'contacted' });
    }
    
    res.status(201).json({ message: 'Follow-up created successfully', followUp });
  } catch (error) {
    console.error('Create follow-up error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a follow-up
exports.updateFollowUp = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, time, followedBy, feedback, status, nextFollowUpDate, nextFollowUpTime } = req.body;
    
    const followUp = await FollowUp.findByPk(id);
    if (!followUp) {
      return res.status(404).json({ message: 'Follow-up not found' });
    }
    
    await followUp.update({
      date,
      time,
      followedBy,
      feedback,
      status,
      nextFollowUpDate,
      nextFollowUpTime
    });
    
    // Update lead status if needed
    const lead = await Lead.findByPk(followUp.leadId);
    if (status === 'converted') {
      await lead.update({ status: 'converted' });
    } else if (status === 'closed') {
      await lead.update({ status: 'closed' });
    }
    
    res.status(200).json({ message: 'Follow-up updated successfully', followUp });
  } catch (error) {
    console.error('Update follow-up error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a follow-up
exports.deleteFollowUp = async (req, res) => {
  try {
    const { id } = req.params;
    
    const followUp = await FollowUp.findByPk(id);
    if (!followUp) {
      return res.status(404).json({ message: 'Follow-up not found' });
    }
    
    await followUp.destroy();
    
    res.status(200).json({ message: 'Follow-up deleted successfully' });
  } catch (error) {
    console.error('Delete follow-up error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};