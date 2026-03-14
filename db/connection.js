const mysql = require('mysql2/promise');
const config = require('./config');

let pool = null;

async function getPool() {
  if (!pool) {
    pool = mysql.createPool(config);
  }
  return pool;
}

async function query(sql, params = []) {
  const p = await getPool();
  const [rows] = await p.execute(sql, params);
  return rows;
}

async function testConnection() {
  try {
    const p = await getPool();
    await p.getConnection();
    return true;
  } catch (err) {
    console.error('Erro ao conectar ao MySQL:', err.message);
    return false;
  }
}

module.exports = { getPool, query, testConnection };
