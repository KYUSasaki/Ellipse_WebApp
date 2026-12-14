const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');
const master = require('../middleware/master');

router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM sistemas_rpg ORDER BY nome ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao listar sistemas de RPG' });
    }
});

router.post('/', auth, async (req, res) => {
    const { nome, descricao } = req.body;

    if (!nome) {
        return res.status(400).json({ message: 'O nome do sistema de RPG é obrigatório.' });
    }

    try {
        const result = await pool.query(
            'INSERT INTO sistemas_rpg (nome, descricao) VALUES ($1, $2) RETURNING *',
            [nome, descricao || null]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        if (err.code === '23505') {
            return res.status(409).json({ message: 'Um sistema de RPG com este nome já existe.' });
        }
        console.error(err);
        res.status(500).json({ message: 'Erro ao criar sistema de RPG' });
    }
});

module.exports = router;
