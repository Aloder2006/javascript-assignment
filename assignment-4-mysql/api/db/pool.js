require('dotenv').config();
const mysql = require('mysql2/promise');

const db = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'store_db'
};

let pool = null;

async function connect() {
  const { database, ...server } = db;

  const root = await mysql.createConnection(server);
  await root.query(`CREATE DATABASE IF NOT EXISTS \`${database}\``);
  await root.end();

  pool = mysql.createPool({ ...db, waitForConnections: true, connectionLimit: 10 });
}

function getPool() {
  if (!pool) {
    throw new Error('the connection pool is not ready yet');
  }
  return pool;
}

module.exports = { connect, getPool, db };
