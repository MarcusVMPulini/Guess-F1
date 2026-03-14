require('dotenv').config();
const path = require('path');
const express = require('express');
const db = require('./db/connection');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Arquivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Rotas HTML (SPA-style: mesma página para as rotas principais)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/jogo', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/ranking', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/sobre', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API de saúde (testa MySQL)
app.get('/api/health', async (req, res) => {
  const dbOk = await db.testConnection();
  res.json({ ok: true, database: dbOk ? 'conectado' : 'desconectado' });
});

// Iniciar servidor
app.listen(PORT, async () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  const dbOk = await db.testConnection();
  if (dbOk) console.log('MySQL: conectado');
  else console.log('MySQL: configure .env e execute db/init.sql');
});
