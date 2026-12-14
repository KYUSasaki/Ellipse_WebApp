# Ellipse WebApp

Plataforma web em português para mesas de RPG: cadastro de jogadores, mesas (campanhas), convites, fichas de personagem e avaliações. É a versão web do projeto Ellipse.

> **Status: em desenvolvimento.** A API (backend) está bem adiantada. No front-end, hoje a página inicial (landing page) está ativa; as telas de login e de painel existem no código, mas estão desativadas em `App.jsx` enquanto o projeto evolui.

## O que a API já faz

- **Contas:** cadastro, login com JWT (expira em 1 hora) e consulta do usuário logado. Senhas guardadas com hash (bcrypt).
- **Sistemas de RPG:** listar e cadastrar sistemas.
- **Mesas:** criar, listar, ver detalhes, editar, desativar e reativar. O mestre convida jogadores, e o jogador aceita ou recusa o convite. O mestre também pode remover jogadores.
- **Personagens:** criar, listar, ver, editar e apagar, com checagem de que só o dono altera a própria ficha.
- **Avaliações:** avaliar mesas e consultar a média.
- **Autorização:** rotas protegidas por middlewares (`auth`, `master`, `characterOwner`).

## Tecnologias

- **Front-end:** React 19, Vite, CSS Modules.
- **Back-end:** Node.js, Express 5, PostgreSQL (`pg`), JWT, bcryptjs, CORS.

## Como rodar

Requisitos: Node.js 20+ e um PostgreSQL acessível.

**Back-end**
```bash
cd backend
cp .env.example .env     # preencha DATABASE_URL e JWT_SECRET
npm install
node server.js           # ou: npx nodemon server.js
```

**Front-end**
```bash
cd frontend
cp .env.example .env     # ajuste VITE_API_URL
npm install
npm run dev
```

## Banco de dados

O código usa estas tabelas: `usuarios`, `mesas`, `sistemas_rpg`, `personagens`, `jogadores_mesas` e `avaliacoes`. O esquema (DDL) ainda não está no repositório.

## Segurança

Nenhuma credencial fica no repositório: a conexão com o banco e a chave do JWT vêm de variáveis de ambiente, e os arquivos `.env` estão no `.gitignore`.

## Estrutura

- `backend/routes/`: rotas da API (auth, systems, campaigns, characters, ratings).
- `backend/middleware/`: autenticação e permissões.
- `frontend/src/pages/`: telas (Home, Login, Dashboard).
- `frontend/src/services/`: chamadas à API.
