const { Sequelize } = require('sequelize');
const config = require('./config');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: config.dbPath,
  logging: config.environment === 'development' ? console.log : false
});

module.exports = sequelize;