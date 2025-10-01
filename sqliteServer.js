const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const PORT = 3000;

// Conectando ao banco de dados SQLite (ou criando se não existir)
const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco:', err.message);
  } else {
    console.log('Conectado ao banco SQLite');
  }
});

// Criando uma tabela de exemplo
db.run(`
  CREATE TABLE IF NOT EXISTS alunos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL,
    cpf TEXT NOT NULL,
    curso TExt NOT NULL,
    polo TEXT NOT NULL,
    status BOOLEAN
  )
`);

// Middleware para receber JSON
app.use(express.json());

// Rota para adicionar usuário
app.post('/users', (req, res) => {
  const { name } = req.body;
  db.run('INSERT INTO ALUNOS (nome, email, cpf, curso, polo, status) VALUES (?,?,?,?,?,?)', [name], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ id: this.lastID, name });
  });
});

// Rota para listar usuários
app.get('/users', (req, res) => {
  db.all('SELECT * FROM users', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Iniciando o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
