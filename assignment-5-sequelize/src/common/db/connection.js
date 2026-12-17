require('dotenv').config();
const { Sequelize } = require('sequelize');

const dialect = process.env.DB_DIALECT || 'mysql';

if (dialect !== 'mysql' && dialect !== 'sqlite') {
  throw new Error('DB_DIALECT must be mysql or sqlite.');
}

const sequelize = dialect === 'sqlite'
  ? new Sequelize({ dialect, storage: process.env.DB_STORAGE || './assignment5.sqlite', logging: false })
  : new Sequelize(process.env.DB_NAME || 'assignment5', process.env.DB_USER || 'root', process.env.DB_PASSWORD || '', {
      dialect,
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 3306),
      logging: false
    });

module.exports = sequelize;
