const express = require('express');
const bp = require('body-parser');
const cors = require('cors');
const path = require('path');

const usuarioController = require('./controller/usuario');

const porta = 3000;
const app = express();

app.use(bp.urlencoded({ extended: true }));
app.use(bp.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Rota HTML
app.get('/Usuario', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'cadastro_usuario.html'));
});

// Rota que usa o controller (SEM MODEL AQUI, SEM SQL AQUI!)
app.post('/CadastroUsuario', usuarioController.cadastrar);

// Teste
app.get('/', (req, res) => {
    res.send("Servidor no ar");
});

app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});
