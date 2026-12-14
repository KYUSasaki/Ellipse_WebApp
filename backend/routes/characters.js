const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');
const isOwner = require('../middleware/characterOwner');

router.post('/', auth, async (req, res) => {
    const { nome, mesa_id, ficha_json } = req.body;
    const usuario_id = req.user.id;

    if (!nome || !mesa_id || !ficha_json) {
        return res.status(400).json({ message: 'Dados obrigatórios ausentes: nome, mesa_id e ficha_json.' });
    }

    try {
        const result = await pool.query(
            "INSERT INTO personagens (nome, mesa_id, usuario_id, ficha_json, ativo) VALUES ($1, $2, $3, $4, TRUE) RETURNING *",
            [nome, mesa_id, usuario_id, ficha_json]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error("Erro ao criar personagem:", err);
        res.status(500).json({ message: "Erro ao criar personagem" });
    }
});

router.get('/me', auth, async (req, res) => {
    const usuario_id = req.user.id;
    try {
        const result = await pool.query(`
            SELECT 
                p.id, 
                p.nome, 
                p.mesa_id, 
                m.nome AS nome_mesa,
                p.ficha_json
            FROM personagens p
            JOIN mesas m ON p.mesa_id = m.id
            WHERE p.usuario_id = $1 AND p.ativo = TRUE
            ORDER BY p.id DESC
        `, [usuario_id]);
        res.json(result.rows);
    } catch (err) {
        console.error("Erro ao listar personagens do usuário:", err);
        res.status(500).send("Erro ao listar personagens do usuário");
    }
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(`
            SELECT 
                p.id, 
                p.nome, 
                p.mesa_id, 
                m.nome AS nome_mesa,
                p.usuario_id,
                u.usuario AS nome_usuario,
                s.nome AS sistema_rpg_nome,
                p.ficha_json
            FROM personagens p
            JOIN mesas m ON p.mesa_id = m.id
            JOIN usuarios u ON p.usuario_id = u.id
            JOIN sistemas_rpg s ON m.sistema_rpg_id = s.id
            WHERE p.id = $1 AND p.ativo = TRUE
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Personagem não encontrado." });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error("Erro ao buscar personagem por ID:", err);
        res.status(500).send("Erro ao buscar personagem");
    }
});

router.put('/:id', auth, isOwner, async (req, res) => {
    const { id } = req.params;
    const { nome, mesa_id, ficha_json } = req.body;

    if (!nome && !mesa_id && !ficha_json) {
        return res.status(400).json({ message: "Nenhum campo para atualizar fornecido." });
    }

    let query = "UPDATE personagens SET ";
    const values = [];
    let setClauses = [];
    let paramIndex = 1;

    if (nome) {
        setClauses.push(`nome = $${paramIndex++}`);
        values.push(nome);
    }
    if (mesa_id) {
        setClauses.push(`mesa_id = $${paramIndex++}`);
        values.push(mesa_id);
    }
    if (ficha_json) {
        setClauses.push(`ficha_json = $${paramIndex++}`);
        values.push(ficha_json);
    }

    query += setClauses.join(', ') + ` WHERE id = $${paramIndex} RETURNING *`;
    values.push(id);

    try {
        const result = await pool.query(query, values);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Personagem não encontrado." });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error("Erro ao atualizar personagem:", err);
        res.status(500).send("Erro ao atualizar personagem");
    }
});

router.delete('/:id', auth, isOwner, async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            "UPDATE personagens SET ativo = FALSE WHERE id = $1 RETURNING id",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Personagem não encontrado ou já desativado." });
        }

        res.json({ message: "Personagem desativado com sucesso (Soft Delete)" });
    } catch (err) {
        console.error("Erro ao desativar personagem:", err);
        res.status(500).send("Erro ao desativar personagem");
    }
});

module.exports = router;