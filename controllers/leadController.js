const { Lead, FollowUp } = require('../models');
const { Op } = require('sequelize');

// Get all leads with filtering and pagination
exports.getAllLeads = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status, source, branch, dateFrom, dateTo } = req.query;
    const offset = (page - 1) * limit;
    
    // Build where clause
    const whereClause = {};
    
    if (search) {
      whereClause[Op.or] = [
        { mobile: { [Op.like]: `%${search}%` } },
        { '$studentDetails.name$': { [Op.like]: `%${search}%` } },
        { '$studentDetails.email$': { [Op.like]: `%${search}%` } },
        { '$studentDetails.location$': { [Op.like]: `%${search}%` } },
        { '$leadDetails.handle$': { [Op.like]: `%${search}%` } }
      ];
    }
    
    if (status) {
      whereClause.status = status;
    }
    
    if (source) {
      whereClause['$leadDetails.source$'] = source;
    }
    
    if (branch) {
      whereClause['$leadDetails.branch$'] = branch;
    }
    
    if (dateFrom && dateTo) {
      whereClause.createdAt = {
        [Op.between]: [new Date(dateFrom), new Date(dateTo)]
      };
    }
    
    const { count, rows } = await Lead.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: FollowUp,
          as: 'followUps',
          order: [['date', 'DESC'], ['time', 'DESC']]
        }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
    
    res.status(200).json({
      leads: rows,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      totalLeads: count
    });
  } catch (error) {
    console.error('Get all leads error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get lead by mobile number
exports.getLeadByMobile = async (req, res) => {
  try {
    const { mobile } = req.params;
    
    const lead = await Lead.findOne({
      where: { mobile },
      include: [
        {
          model: FollowUp,
          as: 'followUps',
          order: [['date', 'DESC'], ['time', 'DESC']]
        }
      ]
    });
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    res.status(200).json({ lead });
  } catch (error) {
    console.error('Get lead by mobile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new lead
exports.createLead = async (req, res) => {
  try {
    const { mobile, leadDetails, studentDetails, courseInterest } = req.body;
    
    // Check if lead already exists
    const existingLead = await Lead.findOne({ where: { mobile } });
    if (existingLead) {
      return res.status(400).json({ message: 'Lead with this mobile number already exists' });
    }
    
    const lead = await Lead.create({
      mobile,
      leadDetails,
      studentDetails,
      courseInterest,
      userId: req.userId
    });
    
    res.status(201).json({ message: 'Lead created successfully', lead });
  } catch (error) {
    console.error('Create lead error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a lead
exports.updateLead = async (req, res) => {
  try {
    const { id } = req.params;
    const { leadDetails, studentDetails, courseInterest, status } = req.body;
    
    const lead = await Lead.findByPk(id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    await lead.update({
      leadDetails: { ...lead.leadDetails, ...leadDetails },
      studentDetails: { ...lead.studentDetails, ...studentDetails },
      courseInterest: { ...lead.courseInterest, ...courseInterest },
      status
    });
    
    res.status(200).json({ message: 'Lead updated successfully', lead });
  } catch (error) {
    console.error('Update lead error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a lead
exports.deleteLead = async (req, res) => {
  try {
    const { id } = req.params;
    
    const lead = await Lead.findByPk(id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    await lead.destroy();
    
    res.status(200).json({ message: 'Lead deleted successfully' });
  } catch (error) {
    console.error('Delete lead error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get lead statistics
exports.getLeadStats = async (req, res) => {
  try {
    const { dateFrom, dateTo } = req.query;
    
    const whereClause = {};
    
    if (dateFrom && dateTo) {
      whereClause.createdAt = {
        [Op.between]: [new Date(dateFrom), new Date(dateTo)]
      };
    }
    
    // Get lead counts by status
    const statusCounts = await Lead.findAll({
      attributes: [
        'status',
        [require('sequelize').fn('COUNT', require('sequelize').col('status')), 'count']
      ],
      where: whereClause,
      group: ['status']
    });
    
    // Get lead counts by source
    const sourceCounts = await Lead.findAll({
      attributes: [
        [require('sequelize').json('leadDetails', '$.source'), 'source'],
        [require('sequelize').fn('COUNT', require('sequelize').col('mobile')), 'count']
      ],
      where: whereClause,
      group: [require('sequelize').json('leadDetails', '$.source')]
    });
    
    // Get follow-up trends
    const followUpTrends = await FollowUp.findAll({
      attributes: [
        'date',
        [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']
      ],
      where: dateFrom && dateTo ? {
        date: {
          [Op.between]: [new Date(dateFrom), new Date(dateTo)]
        }
      } : {},
      group: ['date'],
      order: [['date', 'ASC']],
      limit: 30
    });
    
    res.status(200).json({
      statusCounts,
      sourceCounts,
      followUpTrends
    });
  } catch (error) {
    console.error('Get lead stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};