import { pool } from '../config/db.js';
import { POST_SELECT, withReactions } from './postHelpers.js';

const GROUP_SELECT = `
  SELECT g.id, g.name, g.description, g.cover_url, g.owner_id, g.created_at,
         (SELECT COUNT(*) FROM group_members m WHERE m.group_id = g.id) AS members,
         EXISTS(SELECT 1 FROM group_members m WHERE m.group_id = g.id AND m.user_id = ?) AS is_member
  FROM \`groups\` g`;

const normalize = (g) => ({ ...g, members: Number(g.members), is_member: Boolean(g.is_member) });

export async function listGroups(req, res) {
  const q = `%${(req.query.q || '').trim()}%`;
  const [rows] = await pool.query(
    `${GROUP_SELECT} WHERE g.name LIKE ? ORDER BY members DESC, g.created_at DESC LIMIT 50`,
    [req.user?.id || 0, q]
  );
  res.json(rows.map(normalize));
}

export async function getGroup(req, res) {
  const [rows] = await pool.query(`${GROUP_SELECT} WHERE g.id = ?`, [req.user?.id || 0, req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Grupo não encontrado.' });
  res.json(normalize(rows[0]));
}

export async function createGroup(req, res) {
  const name = req.body.name?.trim();
  if (!name) return res.status(400).json({ error: 'Dê um nome para o grupo.' });
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [r] = await conn.query(
      'INSERT INTO `groups` (name, description, cover_url, owner_id) VALUES (?, ?, ?, ?)',
      [name, req.body.description?.trim() || null, req.body.cover_url || null, req.user.id]
    );
    await conn.query('INSERT INTO group_members (group_id, user_id, role) VALUES (?, ?, ?)', [r.insertId, req.user.id, 'owner']);
    await conn.commit();
    res.status(201).json({ id: r.insertId });
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

export async function joinGroup(req, res) {
  await pool.query('INSERT IGNORE INTO group_members (group_id, user_id) VALUES (?, ?)', [req.params.id, req.user.id]);
  res.json({ is_member: true });
}

export async function leaveGroup(req, res) {
  const [[g]] = await pool.query('SELECT owner_id FROM `groups` WHERE id = ?', [req.params.id]);
  if (g?.owner_id === req.user.id) return res.status(400).json({ error: 'O dono não pode sair do próprio grupo.' });
  await pool.query('DELETE FROM group_members WHERE group_id = ? AND user_id = ?', [req.params.id, req.user.id]);
  res.json({ is_member: false });
}

export async function deleteGroup(req, res) {
  const [[g]] = await pool.query('SELECT owner_id FROM `groups` WHERE id = ?', [req.params.id]);
  if (!g) return res.status(404).json({ error: 'Grupo não encontrado.' });
  if (g.owner_id !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ error: 'Só o dono pode apagar.' });
  await pool.query('DELETE FROM `groups` WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
}

export async function groupPosts(req, res) {
  const userId = req.user?.id || 0;
  const [rows] = await pool.query(
    `${POST_SELECT} WHERE p.group_id = ? ORDER BY p.created_at DESC LIMIT 50`,
    [userId, req.params.id]
  );
  res.json(await withReactions(rows, userId));
}

export async function groupMembers(req, res) {
  const [rows] = await pool.query(
    `SELECT u.id, u.name, u.avatar_url, m.role FROM group_members m JOIN users u ON u.id = m.user_id
     WHERE m.group_id = ? ORDER BY FIELD(m.role, 'owner', 'moderator', 'member'), m.joined_at LIMIT 100`,
    [req.params.id]
  );
  res.json(rows);
}
