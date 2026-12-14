const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
require('dotenv').config();

router.post('/register', async (req, res) => {
    const { usuario, email, senha, telefone } = req.body;
    try {
        const hashedSenha = await bcrypt.hash(senha, 10);

        const result = await pool.query(
            `INSERT INTO usuarios (usuario, email, senha, telefone) 
            VALUES ($1, $2, $3, $4) 
            RETURNING id, usuario, email, telefone`,
            [usuario, email, hashedSenha, telefone || null]
        );

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao cadastrar usuário' });
    }
});

router.post('/login', async (req, res) => {
    const { email, senha } = req.body;
    try {
        const result = await pool.query('SELECT * FROM usuarios WHERE email=$1 AND ativo = TRUE', [email]);
        const user = result.rows[0];

        if (!user) return res.status(400).json({ message: 'Usuário não encontrado ou inativo.' });

        const isMatch = await bcrypt.compare(senha, user.senha);
        if (!isMatch) return res.status(400).json({ message: 'Senha incorreta' });

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao fazer login' });
    }
});

router.get('/me', auth, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, usuario, email, telefone FROM usuarios WHERE id=$1 AND ativo = TRUE',
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado ou desativado.' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao buscar usuário' });
    }
});

module.exports = router;
