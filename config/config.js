require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret_key',
  dbPath: process.env.DB_PATH || './database.sqlite',
  environment: process.env.NODE_ENV || 'development'
};