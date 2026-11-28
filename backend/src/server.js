import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import routes from './routes/index.js';
import { UPLOAD_DIR } from './middlewares/upload.js';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));

app.get('/api/health', (req, res) => res.json({ status: 'brilhando ✨' }));
app.use('/api', routes);
app.use('/api', (req, res) => res.status(404).json({ error: 'Rota não encontrada.' }));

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
  if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(404).json({ error: 'Item não encontrado.' });
  console.error(err);
  res.status(500).json({ error: 'Algo escorregou na careca do servidor.' });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`🟡 baldUp API rodando em http://localhost:${port}`));
