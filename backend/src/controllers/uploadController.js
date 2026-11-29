import { pool } from '../config/db.js';
import { STORAGE, newFileName } from '../middlewares/upload.js';

export async function upload(req, res) {
  if (!req.file) return res.status(400).json({ error: 'Nenhuma imagem enviada.' });

  let filename = req.file.filename;
  if (STORAGE === 'db') {
    filename = newFileName(req.file.mimetype);
    await pool.query('INSERT INTO uploads (filename, mime, data) VALUES (?, ?, ?)', [
      filename,
      req.file.mimetype,
      req.file.buffer,
    ]);
  }

  const base = `${req.protocol}://${req.get('host')}`;
  res.status(201).json({ url: `${base}/uploads/${filename}` });
}

// Entrega uma imagem guardada no banco (UPLOAD_STORAGE=db)
export async function serveFromDb(req, res, next) {
  const [rows] = await pool.query('SELECT mime, data FROM uploads WHERE filename = ?', [req.params.name]);
  if (!rows.length) return next();
  res.set('Content-Type', rows[0].mime);
  res.set('Cache-Control', 'public, max-age=604800, immutable');
  res.send(rows[0].data);
}
