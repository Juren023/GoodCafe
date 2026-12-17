import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'mysql-juren23.alwaysdata.net',
  user: process.env.DB_USER || 'juren23',
  password: process.env.DB_PASSWORD || '@Jr76127564Ap',
  database: process.env.DB_NAME || 'juren23_goodcafe',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});