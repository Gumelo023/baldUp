# 🌐 Colocando o baldUp online (de graça)

O site inteiro (frontend + API) roda num serviço só do **Render**, e o banco fica no
**TiDB Cloud Starter**, que é compatível com MySQL e tem plano gratuito sem cartão.

```
navegador ──► Render (baldup.onrender.com)
                ├── site React (frontend/dist)
                ├── API /api/...
                └── imagens /uploads/... (guardadas no banco)
                        │
                        ▼
                TiDB Cloud (MySQL)
```

> Por que não Aiven? O plano grátis de MySQL da Aiven foi encerrado em novembro de 2026.

## 1. Banco: TiDB Cloud

1. Entre em <https://tidbcloud.com> e crie a conta (dá para entrar com o GitHub).
2. Crie um cluster **Starter** (gratuito). Região: **AWS / N. Virginia (us-east-1)**,
   que é perto do servidor do Render.
3. No cluster, clique em **Connect**:
   - *Connect With*: **General**
   - clique em **Generate Password** e **guarde a senha** (ela só aparece uma vez).
   - anote **HOST**, **PORT** (4000) e **USERNAME** (algo como `3pTAoNNegb47Uc8.root`).

### Criar as tabelas e os dados de exemplo

**Jeito mais fácil (pelo seu PC):** no `backend/.env`, troque temporariamente os dados do banco:

```env
DB_HOST=gateway01.us-east-1.prod.aws.tidbcloud.com
DB_PORT=4000
DB_USER=3pTAoNNegb47Uc8.root
DB_PASSWORD=a_senha_gerada
DB_NAME=baldup
DB_SSL=true
```

e rode dentro de `backend/`:

```bash
npm run db:init    # cria o banco baldup e as tabelas
npm run db:seed    # (opcional) carecas de exemplo
```

Depois volte o `.env` para o seu MySQL local.

**Pelo MySQL Workbench:** crie uma conexão nova com Hostname/Port/Username do TiDB,
na aba **SSL** escolha *Use SSL: Require*, e rode `backend/database/schema.sql`.

## 2. Site + API: Render

1. Entre em <https://render.com> com a conta do GitHub.
2. **New → Blueprint** e escolha o repositório **baldUp**. O Render lê o `render.yaml`.
3. Ele vai pedir os valores que faltam. Cole os do TiDB:
   `DB_HOST`, `DB_PORT` (4000), `DB_USER`, `DB_PASSWORD`.
4. Clique em **Apply / Deploy Blueprint** e espere o build (uns 5 minutos).
5. O link aparece no topo do serviço, algo como `https://baldup.onrender.com`. 🎉

Teste: `https://SEU-LINK.onrender.com/api/health` → `{"status":"brilhando ✨"}`

Para virar admin no site online, rode no TiDB (Workbench ou o SQL Editor do TiDB Cloud):

```sql
UPDATE baldup.users SET role = 'admin' WHERE email = 'seu@email.com';
```

## 3. Bom saber

- **O site dorme.** No plano grátis o Render desliga o servidor depois de 15 minutos sem
  visitas. A primeira visita depois disso demora cerca de 1 minuto. Antes de apresentar,
  abra o site uns minutos antes.
- **Imagens** ficam dentro do banco (`UPLOAD_STORAGE=db`), porque o disco do Render
  grátis é apagado a cada deploy. O TiDB grátis tem 5 GiB, sobra espaço.
- **Cada merge na `main`** faz o Render publicar a versão nova sozinho.
- **Esqueci minha senha:** sem e-mail configurado, o link aparece nos *Logs* do Render.
  Para mandar e-mail de verdade, adicione `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`,
  `SMTP_USER`, `SMTP_PASS` em *Environment* no Render (veja `backend/.env.example`).
- **Mudou o banco?** As tabelas novas precisam ser criadas também no TiDB
  (rode o SQL lá, igual faz no seu MySQL local).
