// db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

const masterDB = mysql.createPool({
  host: process.env.MASTER_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

const slaveDB = mysql.createPool({
  host: process.env.SLAVE_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = { masterDB, slaveDB };
