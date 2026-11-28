import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (req, res) => res.json({ status: 'brilhando ✨' }));
app.use('/api', routes);

// Middleware de erro
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Algo escorregou na careca do servidor.' });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`🟡 baldUp API rodando em http://localhost:${port}`));
