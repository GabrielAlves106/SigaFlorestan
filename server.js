const express = require('express');
const app = express();
const path = require("path");
const port = 4500;
const bodyParser = require('body-parser');
const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'admin',
    database: process.env.DB_NAME || 'siga_florestan',
    port: process.env.DB_PORT || 3307 
});

connection.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err.stack);
        return;
    }
    console.log('Conexão com o MySQL estabelecida como ID:', connection.threadId);
});

app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, "public")));

app.get("/login",(req, res) =>{
    res.sendFile(path.join(__dirname, "public", "login.html"))
});

app.get("/",(req, res) =>{
    res.sendFile(path.join(__dirname, "public", "indexAluno.html"))
});

app.post('/login', (req, res) => {
  const { email, senha } = req.body;

  connection.query(
    'SELECT * FROM alunos WHERE email_aluno = ? AND senha_aluno = ?',
    [email,senha],
    (err, results) =>{
      if (err){
        console.log('Erro na Consulta: ', err);
        return res.status(500).send('Erro Interno');
      }

      if (results.length > 0){
        res.redirect('/');
      } else {
        res.redirect('/login?erro=1');
      }
    }
  );
});

app.get("/notasAluno",(req, res) =>{
    res.sendFile(path.join(__dirname,"public", "notasAluno"))
})

app.listen(port, () =>{
    console.log(`Servidor Rodando na Porta ${port}`);  
});