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
│       ├── components/  # Navbar, PostCard, Comments, PostComposer...
│       ├── context/     # AuthContext (sessão do usuário)
│       ├── pages/       # Home, Login, Cadastro, Feed, Perfil, Grupos, Chat, Admin
│       └── services/    # cliente da API
└── backend/             # Node + Express
    ├── database/        # schema.sql
    └── src/
        ├── config/      # conexão MySQL e script de criação do banco
        ├── controllers/ # auth, usuários, posts
        ├── middlewares/ # autenticação JWT / admin
        └── routes/      # rotas da API
```

## 🌐 Online

Quer colocar no ar? Veja o passo a passo em [DEPLOY.md](DEPLOY.md) (Render + TiDB Cloud, tudo grátis).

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
npm run db:seed           # (opcional) enche o site de carecas de exemplo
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

### 4. Dados de exemplo (para a apresentação)
`npm run db:seed` (ou abrir `backend/database/seed.sql` no Workbench e executar ⚡) cria 13 carecas
fictícios com foto, bio, tempo de careca, brilho e lâmina preferida, mais posts com imagem, curtidas,
reações, comentários, seguidores, 5 grupos, conversas no chat, notificações e algumas denúncias.

- Login de qualquer um: `<apelido>@baldup.seed` / `careca123` (ex.: `lustroso@baldup.seed`, o 1º do ranking)
- Admin de exemplo: `lisandro@baldup.seed` / `careca123`
- Quem já tem conta ganha seguidores, curtidas e uma mensagem de boas-vindas do Seu Lustroso.
- Pode rodar de novo quando quiser: só os usuários `@baldup.seed` são apagados e recriados.
- As fotos ficam em `frontend/public/seed/`.

## 🗺️ Funcionalidades

| Funcionalidade | Status |
|---|---|
| Cadastro, login e sessão (JWT) | ✅ |
| Perfil: foto, nome, bio, tempo de careca, nível de brilho, preferência (gillete/maquininha/navalha) | ✅ |
| Feed "Todos" e "Seguindo" com posts de texto e foto | ✅ |
| Curtidas, comentários e reações engraçadas (✨ brilhou, 🪞 reflexo, 🧽 lustrado, 😎 cegou, 🌬️ vento na nuca) | ✅ |
| Seguir e recomendações de carecas com a mesma preferência | ✅ |
| Chat privado (atualiza a cada 3 s) | ✅ |
| Grupos e comunidades (criar, entrar, sair, postar no grupo) | ✅ |
| Denúncias + painel admin (estatísticas, moderar denúncias, banir, promover admin) | ✅ |
| Esqueci minha senha: link por e-mail que vale 1 hora (sem SMTP no `.env`, o link aparece no console do backend) | ✅ |
| Notificações 🔔 de curtidas, reações, comentários, novos seguidores e mensagens (atualiza a cada 20 s) | ✅ |

Fotos enviadas ficam em `backend/uploads/` (máx. 5 MB, JPG/PNG/GIF/WEBP).

**E-mail de "esqueci minha senha":** preencha `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` e `MAIL_FROM` no `backend/.env` (no Gmail, use uma *senha de app*). Deixando `SMTP_HOST` vazio, nada é enviado e o link aparece no terminal do backend, ótimo para testar.

## 👑 Virar admin

Cadastre-se pelo site e rode no MySQL (Workbench ou terminal):
```sql
UPDATE baldup.users SET role = 'admin' WHERE email = 'seu@email.com';
```
Recarregue a página: o menu **Admin** aparece. Pelo painel você também pode promover outros usuários.

## 🔌 Endpoints da API

Todas as rotas começam com `/api`. 🔒 = precisa estar logado (header `Authorization: Bearer <token>`).

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/register` · `/auth/login` | Cadastro / login (retornam o token) |
| GET 🔒 | `/auth/me` | Usuário logado |
| POST | `/auth/forgot-password` | Envia o link de nova senha para o e-mail |
| GET · POST | `/auth/reset-password` | Confere o token / salva a nova senha |
| POST 🔒 | `/upload` | Envia imagem (campo `file`), retorna `{ url }` |
| GET | `/users?q=` | Buscar usuários |
| GET | `/users/:id` · `/users/:id/posts` | Perfil e posts de um usuário |
| PUT 🔒 | `/users/me` | Editar perfil |
| POST/DELETE 🔒 | `/users/:id/follow` | Seguir / deixar de seguir |
| GET 🔒 | `/users/recommendations` | Carecas recomendados |
| GET | `/posts` (`?following=1`) | Feed |
| POST 🔒 | `/posts` | Criar post (`content`, `image_url`, `group_id`) |
| DELETE 🔒 | `/posts/:id` | Apagar post (dono ou admin) |
| POST 🔒 | `/posts/:id/like` · `/posts/:id/react` | Curtir / reagir (`type`) |
| GET/POST 🔒 | `/posts/:id/comments` | Listar / comentar |
| GET/POST 🔒 | `/groups` | Listar / criar grupos |
| GET | `/groups/:id` · `/groups/:id/posts` · `/groups/:id/members` | Detalhes do grupo |
| POST/DELETE 🔒 | `/groups/:id/join` | Entrar / sair |
| GET 🔒 | `/chats` | Minhas conversas |
| GET/POST 🔒 | `/chats/:userId/messages` | Ler / enviar mensagens |
| GET 🔒 | `/notifications` (`?limit=&before=`) · `/notifications/unread-count` | Minhas notificações / contador do sininho |
| PATCH 🔒 | `/notifications/:id/read` · `/notifications/read-all` | Marcar uma / todas como lidas |
| POST 🔒 | `/reports` | Denunciar (`target_type`, `target_id`, `reason`) |
| 👑 | `/admin/stats`, `/admin/reports`, `/admin/users`, `/admin/content/:type/:id` | Painel admin |

## 🗄️ Atualizando um banco que já existe

Quando uma funcionalidade nova cria tabelas, ela vem com um arquivo em `backend/database/migrations/`.
Se você já tinha criado o banco antes, rode o arquivo novo uma vez (Workbench ⚡ ou
`mysql -u root -p baldup < backend/database/migrations/<arquivo>.sql`). Rodar `npm run db:init` de novo
também funciona: o schema só cria o que ainda não existe.

- `2026-11-28-notificacoes.sql`: tabela `notifications` (sininho 🔔).

## 🆘 Problemas comuns

- **`Access denied for user 'root'@'localhost'`**: a senha em `backend/.env` não é a do seu MySQL. Teste entrar no MySQL Workbench com ela, corrija o `.env` e reinicie o backend (Ctrl+C e `npm run dev`).
- **`Unknown database 'baldup'` / tabela não existe**: rode `npm run db:init` ou abra `backend/database/schema.sql` no Workbench e execute (⚡).
- **Site diz "Não consegui falar com o servidor"**: o backend não está rodando na porta 3001.

## 🤝 Como contribuir (grupo)

1. Crie uma branch: `git checkout -b feature/nome-da-feature`
2. Faça commits pequenos e claros
3. Abra um Pull Request para a `main`

---
<p align="center">Feito com brilho e zero fios. ✨</p>
