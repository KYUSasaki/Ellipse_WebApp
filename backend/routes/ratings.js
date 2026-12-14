const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

router.post('/campaign/:campaignId', auth, async (req, res) => {
    const { rating, review_text } = req.body;
    const campaignId = req.params.campaignId;
    const userId = req.user.id;

    if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'A avaliação (rating) deve ser um número inteiro entre 1 e 5.' });
    }

    try {
        const result = await pool.query(
            `INSERT INTO avaliacoes (mesa_id, usuario_id, nota, review_text) 
             VALUES ($1, $2, $3, $4)
             ON CONFLICT (mesa_id, usuario_id) 
             DO UPDATE SET nota = EXCLUDED.nota, review_text = COALESCE($4, avaliacoes.review_text)
             RETURNING *`,
            [campaignId, userId, rating, review_text || null]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao submeter avaliação" });
    }
});

router.get('/campaign/:campaignId', async (req, res) => {
    const campaignId = req.params.campaignId;

    try {
        const result = await pool.query(`
            SELECT a.nota, a.review_text, a.data_criacao, u.usuario AS nome_avaliador
            FROM avaliacoes a
            JOIN usuarios u ON a.usuario_id = u.id
            WHERE a.mesa_id = $1
            -- Garante que o usuário avaliador não está inativo
            AND u.ativo = TRUE 
            ORDER BY a.data_criacao DESC
        `, [campaignId]);

        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao buscar avaliações" });
    }
});

router.get('/campaign/:campaignId/average', async (req, res) => {
    const campaignId = req.params.campaignId;

    try {
        const result = await pool.query(`
            SELECT 
                CAST(AVG(a.nota) AS DECIMAL(10, 2)) AS media_nota, 
                COUNT(a.nota) AS total_avaliacoes
            FROM avaliacoes a
            JOIN usuarios u ON a.usuario_id = u.id
            WHERE a.mesa_id = $1
            -- Garante que apenas avaliações de usuários ATIVOS contam na média
            AND u.ativo = TRUE
        `, [campaignId]);

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao calcular média de avaliações" });
    }
});

module.exports = router;
