import { pool } from '../config/db.js';

const PUBLIC_FIELDS = `id, name, avatar_url, bio, bald_since, shine_level, shave_preference, created_at`;

export async function getProfile(req, res) {
  const [rows] = await pool.query(`SELECT ${PUBLIC_FIELDS} FROM users WHERE id = ?`, [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Careca não encontrado.' });
  const [[counts]] = await pool.query(
    `SELECT
       (SELECT COUNT(*) FROM follows WHERE following_id = ?) AS followers,
       (SELECT COUNT(*) FROM follows WHERE follower_id = ?) AS following`,
    [req.params.id, req.params.id]
  );
  res.json({ ...rows[0], ...counts });
}

export async function updateProfile(req, res) {
  const { name, bio, avatar_url, bald_since, shine_level, shave_preference } = req.body;
  await pool.query(
    `UPDATE users SET
       name = COALESCE(?, name), bio = COALESCE(?, bio), avatar_url = COALESCE(?, avatar_url),
       bald_since = COALESCE(?, bald_since), shine_level = COALESCE(?, shine_level),
       shave_preference = COALESCE(?, shave_preference)
     WHERE id = ?`,
    [name, bio, avatar_url, bald_since, shine_level, shave_preference, req.user.id]
  );
  res.json({ ok: true });
}

export async function follow(req, res) {
  if (Number(req.params.id) === req.user.id) {
    return res.status(400).json({ error: 'Seguir a si mesmo? Nem o espelho faz isso.' });
  }
  await pool.query('INSERT IGNORE INTO follows (follower_id, following_id) VALUES (?, ?)', [req.user.id, req.params.id]);
  res.json({ ok: true });
}

export async function unfollow(req, res) {
  await pool.query('DELETE FROM follows WHERE follower_id = ? AND following_id = ?', [req.user.id, req.params.id]);
  res.json({ ok: true });
}

// Recomenda carecas com a mesma preferência de raspagem que você ainda não segue
export async function recommendations(req, res) {
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_FIELDS} FROM users u
     WHERE u.id <> ?
       AND u.shave_preference = (SELECT shave_preference FROM users WHERE id = ?)
       AND u.id NOT IN (SELECT following_id FROM follows WHERE follower_id = ?)
     ORDER BY u.shine_level DESC
     LIMIT 10`,
    [req.user.id, req.user.id, req.user.id]
  );
  res.json(rows);
}
