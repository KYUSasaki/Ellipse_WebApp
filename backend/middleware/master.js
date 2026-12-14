const pool = require('../db');

async function isMaster(req, res, next) {
    const campanhaId = req.params.id;
    const userId = req.user.id;

    if (!campanhaId) {
        return res.status(400).json({ message: 'ID da campanha não fornecido.' });
    }

    try {
        const result = await pool.query(
            'SELECT mestre_id FROM mesas WHERE id = $1',
            [campanhaId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Campanha não encontrada.' });
        }

        const mestreId = result.rows[0].mestre_id;

        if (mestreId === userId) {
            next();
        } else {
            return res.status(403).json({ message: 'Acesso negado. Apenas o Mestre da Campanha pode realizar esta ação.' });
        }

    } catch (err) {
        console.error("Erro na verificação de Mestre:", err);
        res.status(500).json({ message: 'Erro interno ao verificar permissões.' });
    }
}

module.exports = isMaster;
