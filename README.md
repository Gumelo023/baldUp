<p align="center">
  <img src="frontend/public/logo.svg" width="96" alt="baldUp" />
</p>

<h1 align="center">baldUp ✨</h1>
<p align="center"><b>A rede social que brilha.</b> Feita por e para carecas com orgulho.</p>

---

## 📌 Sobre

O **baldUp** é uma rede social voltada para pessoas carecas: compartilhe posts, reaja com
humor, encontre gente com a mesma preferência de raspagem e participe de comunidades.

Projeto em grupo da faculdade, construído do zero.

## 🧱 Stack

| Camada    | Tecnologia                           |
|-----------|--------------------------------------|
| Frontend  | React 18 + Vite + Tailwind CSS       |
| Backend   | Node.js + Express                    |
| Banco     | MySQL 8                              |
| Auth      | JWT + bcrypt                         |

## 🎨 Identidade visual: "Brilho Polido"

| Cor      | Hex       | Uso                         |
|----------|-----------|-----------------------------|
| Dourado  | `#F5B700` | Destaques, botões, brilho   |
| Preto    | `#111111` | Texto, bordas, navbar       |
| Creme    | `#FFF8E7` | Fundo                       |

Logo: cabeça lisa com reflexo de brilho em forma de estrela (`frontend/public/logo.svg`, provisório).

## 📁 Estrutura

```
baldUp/
├── frontend/            # React + Vite + Tailwind
│   ├── public/          # logo.svg
│   └── src/
│       ├── components/  # Navbar, Logo, PostCard
│       ├── pages/       # Home, Login, Cadastro, Feed, Perfil, ...
│       └── services/    # cliente da API
└── backend/             # Node + Express
    ├── database/        # schema.sql
    └── src/
        ├── config/      # conexão MySQL e script de criação do banco
        ├── controllers/ # auth, usuários, posts
        ├── middlewares/ # autenticação JWT / admin
        └── routes/      # rotas da API
```

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+ (recomendado 20+)
- MySQL 8 rodando localmente

### 1. Clonar
```bash
git clone https://github.com/Gumelo023/baldUp.git
cd baldUp
```

### 2. Backend
```bash
cd backend
cp .env.example .env      # edite com usuário/senha do seu MySQL
npm install
npm run db:init           # cria o banco "baldup" e todas as tabelas
npm run dev               # API em http://localhost:3001
```
Teste: abra `http://localhost:3001/api/health` → `{"status":"brilhando ✨"}`

### 3. Frontend (em outro terminal)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev               # site em http://localhost:5173
```

## 🗺️ Funcionalidades

| Funcionalidade                                    | Status          |
|---------------------------------------------------|-----------------|
| Cadastro e login (e-mail/senha)                   | ✅ Base pronta   |
| Perfil (foto, nome, bio, tempo de careca, brilho, preferência) | 🟡 Visualização pronta, edição na API |
| Feed com posts de texto                           | ✅ Base pronta   |
| Posts com foto (upload)                           | 🚧 A fazer       |
| Curtidas, comentários e reações engraçadas        | 🟡 API pronta, falta ligar no front |
| Seguir / recomendação por preferência             | 🟡 API pronta, falta ligar no front |
| Chat privado                                      | 🚧 Tabelas criadas |
| Grupos e comunidades                              | 🚧 Tabelas criadas |
| Painel admin / moderação                          | 🚧 Tabelas criadas |

## 🔌 Endpoints principais

| Método | Rota                          | Descrição                       |
|--------|-------------------------------|---------------------------------|
| POST   | `/api/auth/register`          | Cadastro                        |
| POST   | `/api/auth/login`             | Login (retorna JWT)             |
| GET    | `/api/auth/me`                | Usuário logado                  |
| GET    | `/api/users/:id`              | Perfil público                  |
| PUT    | `/api/users/me`               | Editar perfil                   |
| POST   | `/api/users/:id/follow`       | Seguir                          |
| GET    | `/api/users/recommendations`  | Carecas com a mesma preferência |
| GET    | `/api/posts`                  | Feed                            |
| POST   | `/api/posts`                  | Criar post                      |
| POST   | `/api/posts/:id/like`         | Curtir / descurtir              |
| POST   | `/api/posts/:id/react`        | Reagir (brilhou, reflexo, lustrado, cegou, vento_na_nuca) |
| GET/POST | `/api/posts/:id/comments`   | Comentários                     |

Rotas de chat, grupos e admin já existem e respondem `501` até serem implementadas.

### Virar admin
Depois de se cadastrar, rode no MySQL:
```sql
UPDATE baldup.users SET role = 'admin' WHERE email = 'seu@email.com';
```

## 🤝 Como contribuir (grupo)

1. Crie uma branch: `git checkout -b feature/nome-da-feature`
2. Faça commits pequenos e claros
3. Abra um Pull Request para a `main`

---
<p align="center">Feito com brilho e zero fios. ✨</p>
