const sequelize = require('../config/db');
const User = require('./User');
const Lead = require('./Lead');
const FollowUp = require('./FollowUp');

// Define relationships
User.hasMany(Lead, { foreignKey: 'userId' });
Lead.belongsTo(User, { foreignKey: 'userId' });

Lead.hasMany(FollowUp, { foreignKey: 'leadId' });
FollowUp.belongsTo(Lead, { foreignKey: 'leadId' });

const db = {
  sequelize,
  User,
  Lead,
  FollowUp
};

module.exports = db;