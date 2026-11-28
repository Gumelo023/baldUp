export function upload(req, res) {
  if (!req.file) return res.status(400).json({ error: 'Nenhuma imagem enviada.' });
  const base = `${req.protocol}://${req.get('host')}`;
  res.status(201).json({ url: `${base}/uploads/${req.file.filename}` });
}
