const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Lead = sequelize.define('Lead', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  mobile: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  leadDetails: {
    type: DataTypes.JSON,
    defaultValue: {}
  },
  studentDetails: {
    type: DataTypes.JSON,
    defaultValue: {}
  },
  courseInterest: {
    type: DataTypes.JSON,
    defaultValue: {}
  },
  status: {
    type: DataTypes.ENUM('new', 'contacted', 'qualified', 'converted', 'closed'),
    defaultValue: 'new'
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  timestamps: true,
  tableName: 'leads'
});

module.exports = Lead;