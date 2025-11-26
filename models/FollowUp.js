const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const FollowUp = sequelize.define('FollowUp', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  time: {
    type: DataTypes.STRING,
    allowNull: false
  },
  followedBy: {
    type: DataTypes.STRING,
    allowNull: false
  },
  feedback: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('next follow', 'visit office', 'interested', 'not interested', 'converted', 'closed'),
    allowNull: false
  },
  nextFollowUpDate: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  nextFollowUpTime: {
    type: DataTypes.STRING,
    allowNull: true
  },
  leadId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'leads',
      key: 'id'
    }
  }
}, {
  timestamps: true,
  tableName: 'follow_ups'
});

module.exports = FollowUp;