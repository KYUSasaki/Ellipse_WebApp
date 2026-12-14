const pool = require('../db');

async function characterOwner(req, res, next) {
    const userId = req.user.id; 
    const characterId = req.params.id;

    if (!userId || !characterId) {
        return res.status(401).json({ message: 'Acesso negado: ID de usuário ou personagem ausente.' });
    }

    try {
        const result = await pool.query(
            "SELECT usuario_id FROM personagens WHERE id = $1 AND ativo = TRUE",
            [characterId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Personagem não encontrado.' });
        }

        const ownerId = result.rows[0].usuario_id;
        
        if (ownerId === userId) {
            next();
        } else {
            res.status(403).json({ message: 'Acesso negado: Você não é o dono deste personagem.' });
        }
    } catch (err) {
        console.error("Erro na verificação de CharacterOwner:", err);
        res.status(500).json({ message: 'Erro interno ao verificar propriedade do personagem.' });
    }
}

module.exports = characterOwner;
