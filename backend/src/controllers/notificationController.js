import { pool } from '../config/db.js';

const PREVIEW_MAX = 140;

function cut(text) {
  if (!text) return null;
  return text.length > PREVIEW_MAX ? `${text.slice(0, PREVIEW_MAX - 1)}…` : text;
}

// Dono de um post (ou null se o post não existir)
async function postOwner(postId) {
  const [[post]] = await pool.query('SELECT user_id FROM posts WHERE id = ?', [postId]);
  return post?.user_id ?? null;
}

// Cria uma notificação. Nunca derruba a ação principal: se der erro
// (ex.: migração ainda não rodada), só registra no console.
//  - ninguém é notificado das próprias ações
//  - curtida/reação/seguir: troca a notificação anterior igual em vez de acumular
//  - mensagem: enquanto não for lida, fica uma só por remetente (com a última prévia)
export async function notify({ userId, actorId, type, postId = null, reactionType = null, preview = null }) {
  try {
    if (!userId || Number(userId) === Number(actorId)) return;
    if (type === 'message') {
      const [r] = await pool.query(
        `UPDATE notifications SET preview = ?, created_at = NOW()
         WHERE user_id = ? AND actor_id = ? AND type = 'message' AND read_at IS NULL`,
        [cut(preview), userId, actorId]
      );
      if (r.affectedRows) return;
    } else if (type !== 'comment') {
      await unnotify({ userId, actorId, type, postId });
    }
    await pool.query(
      `INSERT INTO notifications (user_id, actor_id, type, post_id, reaction_type, preview)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, actorId, type, postId, reactionType, cut(preview)]
    );
  } catch (err) {
    console.error('Falha ao criar notificação:', err.message);
  }
}

// Remove a notificação de uma ação desfeita (descurtir, tirar reação, deixar de seguir)
export async function unnotify({ userId, actorId, type, postId = null }) {
  try {
    await pool.query(
      'DELETE FROM notifications WHERE user_id = ? AND actor_id = ? AND type = ? AND post_id <=> ?',
      [userId, actorId, type, postId]
    );
  } catch (err) {
    console.error('Falha ao remover notificação:', err.message);
  }
}

export async function notifyPostOwner({ postId, actorId, type, reactionType, preview }) {
  const owner = await postOwner(postId).catch(() => null);
  return notify({ userId: owner, actorId, type, postId: Number(postId), reactionType, preview });
}

export async function unnotifyPostOwner({ postId, actorId, type }) {
  const owner = await postOwner(postId).catch(() => null);
  if (owner) return unnotify({ userId: owner, actorId, type, postId: Number(postId) });
}

// Marca como lidas as notificações de mensagem de alguém (ao abrir a conversa)
export async function markMessagesRead(userId, actorId) {
  try {
    await pool.query(
      `UPDATE notifications SET read_at = NOW()
       WHERE user_id = ? AND actor_id = ? AND type = 'message' AND read_at IS NULL`,
      [userId, actorId]
    );
  } catch (err) {
    console.error('Falha ao marcar notificações:', err.message);
  }
}

// ---------- Rotas ----------

// GET /notifications?limit=30&before=<id>
export async function list(req, res) {
  const limit = Math.min(Number(req.query.limit) || 30, 100);
  const before = Number(req.query.before) || 0;
  const [rows] = await pool.query(
    `SELECT n.id, n.type, n.post_id, n.reaction_type, n.preview, n.read_at, n.created_at,
            p.group_id, LEFT(p.content, 60) AS post_excerpt,
            u.id AS actor_id, u.name AS actor_name, u.avatar_url AS actor_avatar
     FROM notifications n
     JOIN users u ON u.id = n.actor_id
     LEFT JOIN posts p ON p.id = n.post_id
     WHERE n.user_id = ? AND u.is_banned = FALSE ${before ? 'AND n.id < ?' : ''}
     ORDER BY n.created_at DESC, n.id DESC
     LIMIT ?`,
    before ? [req.user.id, before, limit] : [req.user.id, limit]
  );
  res.json(rows.map((r) => ({ ...r, read: r.read_at !== null })));
}

// GET /notifications/unread-count
export async function unreadCount(req, res) {
  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM notifications n JOIN users u ON u.id = n.actor_id
     WHERE n.user_id = ? AND n.read_at IS NULL AND u.is_banned = FALSE`,
    [req.user.id]
  );
  res.json({ unread: Number(total) });
}

// PATCH /notifications/:id/read
export async function markRead(req, res) {
  const [r] = await pool.query(
    'UPDATE notifications SET read_at = COALESCE(read_at, NOW()) WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id]
  );
  if (!r.affectedRows) return res.status(404).json({ error: 'Notificação não encontrada.' });
  res.json({ ok: true });
}

// PATCH /notifications/read-all
export async function markAllRead(req, res) {
  await pool.query('UPDATE notifications SET read_at = NOW() WHERE user_id = ? AND read_at IS NULL', [req.user.id]);
  res.json({ ok: true });
}
