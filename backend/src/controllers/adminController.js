import { pool } from '../config/db.js';

const TARGETS = ['user', 'post', 'comment', 'group'];
const STATUSES = ['pendente', 'resolvido', 'descartado'];

// Qualquer usuário logado pode denunciar
export async function createReport(req, res) {
  const { target_type, target_id, reason } = req.body;
  if (!TARGETS.includes(target_type) || !target_id) return res.status(400).json({ error: 'Denúncia inválida.' });
  if (!reason?.trim()) return res.status(400).json({ error: 'Conte o motivo da denúncia.' });
  await pool.query(
    'INSERT INTO reports (reporter_id, target_type, target_id, reason) VALUES (?, ?, ?, ?)',
    [req.user.id, target_type, target_id, reason.trim().slice(0, 500)]
  );
  res.status(201).json({ ok: true });
}

export async function stats(req, res) {
  const [[s]] = await pool.query(
    `SELECT
       (SELECT COUNT(*) FROM users) AS users,
       (SELECT COUNT(*) FROM users WHERE is_banned) AS banned,
       (SELECT COUNT(*) FROM posts) AS posts,
       (SELECT COUNT(*) FROM comments) AS comments,
       (SELECT COUNT(*) FROM \`groups\`) AS \`groups\`,
       (SELECT COUNT(*) FROM messages) AS messages,
       (SELECT COUNT(*) FROM reports WHERE status = 'pendente') AS pending_reports`
  );
  res.json(Object.fromEntries(Object.entries(s).map(([k, v]) => [k, Number(v)])));
}

export async function listReports(req, res) {
  const status = STATUSES.includes(req.query.status) ? req.query.status : 'pendente';
  const [rows] = await pool.query(
    `SELECT r.id, r.target_type, r.target_id, r.reason, r.status, r.created_at,
            u.id AS reporter_id, u.name AS reporter_name,
            CASE r.target_type
              WHEN 'post' THEN (SELECT LEFT(content, 200) FROM posts WHERE id = r.target_id)
              WHEN 'comment' THEN (SELECT LEFT(content, 200) FROM comments WHERE id = r.target_id)
              WHEN 'user' THEN (SELECT name FROM users WHERE id = r.target_id)
              WHEN 'group' THEN (SELECT name FROM \`groups\` WHERE id = r.target_id)
            END AS target_preview
     FROM reports r JOIN users u ON u.id = r.reporter_id
     WHERE r.status = ? ORDER BY r.created_at DESC LIMIT 100`,
    [status]
  );
  res.json(rows);
}

export async function updateReport(req, res) {
  if (!STATUSES.includes(req.body.status)) return res.status(400).json({ error: 'Status inválido.' });
  await pool.query('UPDATE reports SET status = ?, resolved_by = ? WHERE id = ?', [req.body.status, req.user.id, req.params.id]);
  res.json({ ok: true });
}

// Apaga o conteúdo denunciado (post, comentário ou grupo)
export async function removeTarget(req, res) {
  const tables = { post: 'posts', comment: 'comments', group: '`groups`' };
  const table = tables[req.params.type];
  if (!table) return res.status(400).json({ error: 'Tipo inválido.' });
  await pool.query(`DELETE FROM ${table} WHERE id = ?`, [req.params.id]);
  res.json({ ok: true });
}

export async function listUsers(req, res) {
  const q = `%${(req.query.q || '').trim()}%`;
  const [rows] = await pool.query(
    `SELECT id, name, email, role, is_banned, created_at,
            (SELECT COUNT(*) FROM posts WHERE user_id = users.id) AS posts
     FROM users WHERE name LIKE ? OR email LIKE ? ORDER BY created_at DESC LIMIT 100`,
    [q, q]
  );
  res.json(rows.map((u) => ({ ...u, is_banned: Boolean(u.is_banned), posts: Number(u.posts) })));
}

export async function setBan(req, res) {
  if (Number(req.params.id) === req.user.id) return res.status(400).json({ error: 'Não dá para se banir.' });
  const banned = Boolean(req.body.banned);
  await pool.query('UPDATE users SET is_banned = ? WHERE id = ?', [banned, req.params.id]);
  res.json({ is_banned: banned });
}

export async function setRole(req, res) {
  if (!['user', 'admin'].includes(req.body.role)) return res.status(400).json({ error: 'Papel inválido.' });
  if (Number(req.params.id) === req.user.id) return res.status(400).json({ error: 'Não dá para mudar o próprio papel.' });
  await pool.query('UPDATE users SET role = ? WHERE id = ?', [req.body.role, req.params.id]);
  res.json({ role: req.body.role });
}
