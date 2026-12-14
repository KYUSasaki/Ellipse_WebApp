const express = require("express");
const pool = require("./db");
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const systemRoutes = require('./routes/systems');
const campaignRoutes = require('./routes/campaigns');
const characterRoutes = require('./routes/characters');
const ratingRoutes = require('./routes/ratings');
const auth = require('./middleware/auth');

const app = express();

app.use(cors({
  origin: 'https://ellipserpg.com.br'
}));
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/systems', systemRoutes);
app.use('/campaigns', campaignRoutes);
app.use('/characters', characterRoutes);
app.use('/ratings', ratingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
