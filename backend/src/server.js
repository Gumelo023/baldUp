import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import routes from './routes/index.js';
import { UPLOAD_DIR, STORAGE } from './middlewares/upload.js';
import { serveFromDb } from './controllers/uploadController.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, '../../frontend/dist');

// Endereços que podem chamar a API (vários separados por vírgula).
// O Render preenche RENDER_EXTERNAL_URL sozinho com o link público do site.
const origins = [process.env.FRONTEND_URL, process.env.RENDER_EXTERNAL_URL, 'http://localhost:5173']
  .filter(Boolean)
  .flatMap((o) => o.split(','))
  .map((o) => o.trim().replace(/\/$/, ''));

const app = express();
app.set('trust proxy', 1); // atrás do proxy HTTPS do Render: req.protocol vira "https"
app.use(cors({ origin: origins }));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));
if (STORAGE === 'db') {
  app.get('/uploads/:name', (req, res, next) => serveFromDb(req, res, next).catch(next));
}

app.get('/api/health', (req, res) => res.json({ status: 'brilhando ✨' }));
app.use('/api', routes);
app.use('/api', (req, res) => res.status(404).json({ error: 'Rota não encontrada.' }));

// Em produção o próprio backend entrega o site (frontend/dist, gerado pelo npm run build).
// Assim fica tudo num link só, sem problema de CORS.
if (fs.existsSync(path.join(FRONTEND_DIST, 'index.html'))) {
  app.use(express.static(FRONTEND_DIST, { index: false, maxAge: '1h' }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/uploads/')) return next();
    res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
  });
  console.log('🖥️  Servindo o frontend de frontend/dist');
}

// Middleware de erro
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const msg = err.code === 'LIMIT_FILE_SIZE' ? 'Imagem muito grande (máx. 5 MB).' : err.field || 'Erro no upload.';
    return res.status(400).json({ error: msg });
  }
  if (err.code === 'ER_ACCESS_DENIED_ERROR') {
    console.error('❌ MySQL recusou usuário/senha. Confira DB_USER e DB_PASSWORD no backend/.env');
    return res.status(500).json({ error: 'Backend não conseguiu entrar no MySQL. Confira o .env.' });
  }
  if (err.code === 'ER_BAD_DB_ERROR' || err.code === 'ER_NO_SUCH_TABLE') {
    console.error('❌ Banco/tabelas não existem. Rode backend/database/schema.sql (npm run db:init)');
    return res.status(500).json({ error: 'Banco não criado. Rode o schema.sql.' });
  }
  if (['ECONNREFUSED', 'ETIMEDOUT', 'ENOTFOUND', 'HANDSHAKE_SSL_ERROR'].includes(err.code)) {
    console.error('❌ Não consegui conectar no MySQL (' + err.code + '). Confira DB_HOST, DB_PORT e DB_SSL.');
    return res.status(500).json({ error: 'Backend não conseguiu conectar no banco.' });
  }
  if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(404).json({ error: 'Item não encontrado.' });
  console.error(err);
  res.status(500).json({ error: 'Algo escorregou na careca do servidor.' });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`🟡 baldUp API rodando na porta ${port}`));
