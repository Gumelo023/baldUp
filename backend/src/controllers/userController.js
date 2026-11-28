import { pool } from '../config/db.js';
import { notify, unnotify } from './notificationController.js';

const PUBLIC_FIELDS = `u.id, u.name, u.avatar_url, u.bio, u.bald_since, u.shine_level, u.shave_preference, u.created_at`;
const PREFS = ['gillete', 'maquininha', 'navalha'];

export async function searchUsers(req, res) {
  const q = `%${(req.query.q || '').trim()}%`;
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_FIELDS} FROM users u WHERE u.is_banned = FALSE AND u.name LIKE ? ORDER BY u.name LIMIT 20`,
    [q]
  );
  res.json(rows);
}

export async function getProfile(req, res) {
  const viewer = req.user?.id || 0;
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_FIELDS},
       (SELECT COUNT(*) FROM follows WHERE following_id = u.id) AS followers,
       (SELECT COUNT(*) FROM follows WHERE follower_id = u.id) AS following,
       EXISTS(SELECT 1 FROM follows WHERE follower_id = ? AND following_id = u.id) AS is_following
     FROM users u WHERE u.id = ?`,
    [viewer, req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Careca não encontrado.' });
  const u = rows[0];
  res.json({ ...u, followers: Number(u.followers), following: Number(u.following), is_following: Boolean(u.is_following) });
}

export async function updateProfile(req, res) {
  const { name, bio, avatar_url, bald_since, shine_level, shave_preference } = req.body;
  if (name !== undefined && !String(name).trim()) return res.status(400).json({ error: 'Nome não pode ficar vazio.' });
  if (shine_level !== undefined && (shine_level < 1 || shine_level > 10)) {
    return res.status(400).json({ error: 'Nível de brilho vai de 1 a 10.' });
  }
  if (shave_preference && !PREFS.includes(shave_preference)) {
    return res.status(400).json({ error: 'Preferência inválida.' });
  }
  await pool.query(
    `UPDATE users SET
       name = COALESCE(?, name), bio = ?, avatar_url = ?,
       bald_since = ?, shine_level = COALESCE(?, shine_level), shave_preference = ?
     WHERE id = ?`,
    [
      name?.trim() || null, bio?.trim() || null, avatar_url || null,
      bald_since || null, shine_level || null, shave_preference || null, req.user.id,
    ]
  );
  const [[user]] = await pool.query(
    `SELECT id, name, email, role, avatar_url, bio, bald_since, shine_level, shave_preference FROM users WHERE id = ?`,
    [req.user.id]
  );
  res.json(user);
}

export async function follow(req, res) {
  if (Number(req.params.id) === req.user.id) {
    return res.status(400).json({ error: 'Seguir a si mesmo? Nem o espelho faz isso.' });
  }
  const [r] = await pool.query('INSERT IGNORE INTO follows (follower_id, following_id) VALUES (?, ?)', [req.user.id, req.params.id]);
  if (r.affectedRows) await notify({ userId: Number(req.params.id), actorId: req.user.id, type: 'follow' });
  res.json({ following: true });
}

export async function unfollow(req, res) {
  const [r] = await pool.query('DELETE FROM follows WHERE follower_id = ? AND following_id = ?', [req.user.id, req.params.id]);
  if (r.affectedRows) await unnotify({ userId: Number(req.params.id), actorId: req.user.id, type: 'follow' });
  res.json({ following: false });
}

// Carecas com a mesma preferência de raspagem que você ainda não segue.
// Se não tiver preferência (ou acabar a lista), completa com os mais brilhantes.
export async function recommendations(req, res) {
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_FIELDS},
       (u.shave_preference <=> (SELECT shave_preference FROM users WHERE id = ?)) AS same_preference
     FROM users u
     WHERE u.id <> ? AND u.is_banned = FALSE
       AND u.id NOT IN (SELECT following_id FROM follows WHERE follower_id = ?)
     ORDER BY same_preference DESC, u.shine_level DESC, u.created_at DESC
     LIMIT 6`,
    [req.user.id, req.user.id, req.user.id]
  );
  res.json(rows.map((r) => ({ ...r, same_preference: Boolean(r.same_preference) && r.shave_preference !== null })));
}
