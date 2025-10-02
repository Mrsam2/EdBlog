const mysql = require('mysql2/promise');

let pool = null;

function getDb() {
  if (!pool) {
    const host = process.env.DB_HOST || '127.0.0.1';
    const user = process.env.DB_USER || 'root';
    const password = process.env.DB_PASSWORD || '';
    const database = process.env.DB_NAME || 'edblogs2';
    const port = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306;

    pool = mysql.createPool({
      host,
      user,
      password,
      database,
      port,
      connectionLimit: 10,
      supportBigNumbers: true,
      dateStrings: true,
    });

    console.log(`Database connected to ${host}:${port}/${database}`);
  }
  return pool;
}

module.exports = { getDb };