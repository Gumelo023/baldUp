import { pool } from '../config/db.js';

export const REACTIONS = ['brilhou', 'reflexo', 'lustrado', 'cegou', 'vento_na_nuca'];

export async function listFeed(req, res) {
  const [rows] = await pool.query(
    `SELECT p.id, p.content, p.image_url, p.created_at,
            u.id AS author_id, u.name AS author_name, u.avatar_url AS author_avatar,
            (SELECT COUNT(*) FROM post_likes l WHERE l.post_id = p.id) AS likes,
            (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments
     FROM posts p JOIN users u ON u.id = p.user_id
     WHERE p.group_id IS NULL
     ORDER BY p.created_at DESC
     LIMIT 50`
  );
  res.json(rows);
}

export async function createPost(req, res) {
  const { content, image_url, group_id } = req.body;
  if (!content && !image_url) return res.status(400).json({ error: 'Post vazio não brilha.' });
  const [r] = await pool.query(
    'INSERT INTO posts (user_id, content, image_url, group_id) VALUES (?, ?, ?, ?)',
    [req.user.id, content || null, image_url || null, group_id || null]
  );
  res.status(201).json({ id: r.insertId });
}

export async function toggleLike(req, res) {
  const [r] = await pool.query('DELETE FROM post_likes WHERE post_id = ? AND user_id = ?', [req.params.id, req.user.id]);
  if (!r.affectedRows) {
    await pool.query('INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)', [req.params.id, req.user.id]);
    return res.json({ liked: true });
  }
  res.json({ liked: false });
}

export async function react(req, res) {
  const { type } = req.body;
  if (!REACTIONS.includes(type)) return res.status(400).json({ error: 'Reação inválida.', valid: REACTIONS });
  await pool.query(
    `INSERT INTO post_reactions (post_id, user_id, type) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE type = VALUES(type)`,
    [req.params.id, req.user.id, type]
  );
  res.json({ ok: true });
}

export async function listComments(req, res) {
  const [rows] = await pool.query(
    `SELECT c.id, c.content, c.created_at, u.id AS author_id, u.name AS author_name
     FROM comments c JOIN users u ON u.id = c.user_id
     WHERE c.post_id = ? ORDER BY c.created_at`,
    [req.params.id]
  );
  res.json(rows);
}

export async function addComment(req, res) {
  if (!req.body.content) return res.status(400).json({ error: 'Comentário vazio.' });
  const [r] = await pool.query(
    'INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)',
    [req.params.id, req.user.id, req.body.content]
  );
  res.status(201).json({ id: r.insertId });
}
