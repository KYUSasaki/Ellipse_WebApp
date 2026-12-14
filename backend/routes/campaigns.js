const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');
const isMaster = require('../middleware/master');

router.get('/', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT 
                m.id, 
                m.nome, 
                m.descricao, 
                m.data_criacao,
                m.mestre_id,
                u.usuario AS mestre_usuario, 
                s.nome AS sistema_rpg_nome
            FROM mesas m
            JOIN usuarios u ON m.mestre_id = u.id
            JOIN sistemas_rpg s ON m.sistema_rpg_id = s.id
            WHERE m.ativo = TRUE
            ORDER BY m.data_criacao DESC;
        `);
        res.json(result.rows);
    } catch (err) {
        console.error("Erro ao listar todas as campanhas:", err);
        res.status(500).send("Erro ao listar todas as campanhas");
    }
});

router.post('/', auth, async (req, res) => {
    const mestre_id = req.user.id; 
    const { nome, descricao, sistema_rpg_id } = req.body;

    if (!nome || !sistema_rpg_id) {
        return res.status(400).json({ message: "Nome e sistema de RPG são obrigatórios." });
    }

    try {
        const result = await pool.query(
            "INSERT INTO mesas (nome, descricao, data_criacao, mestre_id, sistema_rpg_id, ativo) VALUES ($1, $2, NOW(), $3, $4, TRUE) RETURNING *",
            [nome, descricao, mestre_id, sistema_rpg_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error("Erro ao criar mesa:", err);
        res.status(500).send("Erro ao criar mesa");
    }
});

router.get('/me', auth, async (req, res) => {
    const userId = req.user.id;
    try {
        const result = await pool.query(`
            -- 1. Campanhas onde o usuário é o MESTRE
            SELECT 
                m.id, 
                m.nome, 
                m.descricao, 
                u.usuario AS mestre_usuario,
                'Mestre' AS papel,
                s.nome AS sistema_rpg_nome
            FROM mesas m
            JOIN usuarios u ON m.mestre_id = u.id
            JOIN sistemas_rpg s ON m.sistema_rpg_id = s.id
            WHERE m.mestre_id = $1 AND m.ativo = TRUE

            UNION

            -- 2. Campanhas onde o usuário é um JOGADOR com status 'aceito'
            SELECT 
                m.id, 
                m.nome, 
                m.descricao,
                u.usuario AS mestre_usuario,
                jm.papel AS papel,
                s.nome AS sistema_rpg_nome
            FROM jogadores_mesas jm
            JOIN mesas m ON jm.mesa_id = m.id
            JOIN usuarios u ON m.mestre_id = u.id
            JOIN sistemas_rpg s ON m.sistema_rpg_id = s.id
            WHERE jm.usuario_id = $1 AND m.ativo = TRUE AND jm.status_convite = 'aceito';
        `, [userId]);

        res.json(result.rows);
    } catch (err) {
        console.error("Erro ao buscar campanhas do usuário:", err);
        res.status(500).json({ message: "Erro ao buscar campanhas do usuário" });
    }
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(`
            SELECT 
                m.id, 
                m.nome, 
                m.descricao, 
                m.data_criacao,
                m.mestre_id,
                u.usuario AS mestre_usuario, 
                s.nome AS sistema_rpg_nome
            FROM mesas m
            JOIN usuarios u ON m.mestre_id = u.id
            JOIN sistemas_rpg s ON m.sistema_rpg_id = s.id
            WHERE m.id = $1 AND m.ativo = TRUE;
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Mesa não encontrada" });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error("Erro ao buscar mesa por ID:", err);
        res.status(500).send("Erro ao buscar mesa");
    }
});

router.post('/:id/invite', auth, isMaster, async (req, res) => {
    const mesa_id = req.params.id;
    const { usuario_id, papel } = req.body;

    if (!usuario_id || !papel) {
        return res.status(400).json({ message: "ID do usuário e papel são obrigatórios." });
    }

    try {
        const result = await pool.query(
            `
            INSERT INTO jogadores_mesas (usuario_id, mesa_id, papel, status_convite) 
            VALUES ($1, $2, $3, 'pendente') 
            ON CONFLICT (usuario_id, mesa_id) 
            DO UPDATE SET papel = $3, status_convite = 'pendente' 
            RETURNING *
            `,
            [usuario_id, mesa_id, papel]
        );
        
        res.status(201).json({ message: "Convite enviado com sucesso (status: pendente)", invite: result.rows[0] });

    } catch (err) {
        console.error("Erro ao enviar convite:", err);
        res.status(500).send("Erro ao enviar convite");
    }
});

router.patch('/invite/:mesaId/accept', auth, async (req, res) => {
    const mesaId = req.params.mesaId;
    const userId = req.user.id;

    try {
        const result = await pool.query(
            `
            UPDATE jogadores_mesas 
            SET status_convite = 'aceito' 
            WHERE mesa_id = $1 AND usuario_id = $2 AND status_convite = 'pendente'
            RETURNING *
            `,
            [mesaId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Convite não encontrado ou já aceito/rejeitado." });
        }
        
        res.json({ message: "Convite aceito com sucesso." });
    } catch (err) {
        console.error("Erro ao aceitar convite:", err);
        res.status(500).send("Erro ao aceitar convite");
    }
});

router.patch('/invite/:mesaId/reject', auth, async (req, res) => {
    const mesaId = req.params.mesaId;
    const userId = req.user.id;

    try {
        const result = await pool.query(
            `
            UPDATE jogadores_mesas 
            SET status_convite = 'rejeitado' 
            WHERE mesa_id = $1 AND usuario_id = $2 AND status_convite = 'pendente'
            RETURNING *
            `,
            [mesaId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Convite não encontrado ou já aceito/rejeitado." });
        }
        
        res.json({ message: "Convite rejeitado com sucesso." });
    } catch (err) {
        console.error("Erro ao rejeitar convite:", err);
        res.status(500).send("Erro ao rejeitar convite");
    }
});

router.put('/:id', auth, isMaster, async (req, res) => {
    const { id } = req.params;
    const { nome, descricao } = req.body;

    if (!nome && !descricao) {
        return res.status(400).json({ message: "Nenhum campo para atualizar fornecido." });
    }

    let query = "UPDATE mesas SET ";
    const values = [];
    let setClauses = [];
    let paramIndex = 1;

    if (nome) {
        setClauses.push(`nome = $${paramIndex++}`);
        values.push(nome);
    }
    if (descricao) {
        setClauses.push(`descricao = $${paramIndex++}`);
        values.push(descricao);
    }

    query += setClauses.join(', ') + ` WHERE id = $${paramIndex} RETURNING *`;
    values.push(id);

    try {
        const result = await pool.query(query, values);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Mesa não encontrada" });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error("Erro ao atualizar mesa:", err);
        res.status(500).send("Erro ao atualizar mesa");
    }
});

router.delete('/:id', auth, isMaster, async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            "UPDATE mesas SET ativo = FALSE WHERE id = $1 RETURNING id",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Mesa não encontrada ou já desativada." });
        }

        res.json({ message: "Mesa desativada com sucesso (Soft Delete)" });
    } catch (err) {
        console.error("Erro ao desativar mesa:", err);
        res.status(500).send("Erro ao desativar mesa");
    }
});

router.patch('/:id/reactivate', auth, isMaster, async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            "UPDATE mesas SET ativo = TRUE WHERE id = $1 RETURNING id, nome, ativo",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Mesa não encontrada." });
        }

        res.json({ message: `Mesa '${result.rows[0].nome}' reativada com sucesso.`, id: result.rows[0].id, ativo: result.rows[0].ativo });
    } catch (err) {
        console.error("Erro ao reativar mesa:", err);
        res.status(500).send("Erro ao reativar mesa");
    }
});

router.delete('/:id/player/:usuarioId', auth, isMaster, async (req, res) => {
    const { id, usuarioId } = req.params; 
    try {
        const result = await pool.query(
            "DELETE FROM jogadores_mesas WHERE mesa_id = $1 AND usuario_id = $2 RETURNING *",
            [id, usuarioId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Associação jogador/mesa não encontrada." });
        }

        res.json({ message: `Jogador ${usuarioId} removido da mesa ${id} com sucesso.` });
    } catch (err) {
        console.error("Erro ao remover jogador da mesa:", err);
        res.status(500).send("Erro ao remover jogador da mesa");
    }
});

module.exports = router;