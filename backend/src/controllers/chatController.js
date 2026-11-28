import { pool } from '../config/db.js';
import { notify, markMessagesRead } from './notificationController.js';

// Conversa sempre guardada com o menor id em user_a_id, para não duplicar
async function findOrCreateConversation(me, other) {
  const [a, b] = me < other ? [me, other] : [other, me];
  await pool.query('INSERT IGNORE INTO conversations (user_a_id, user_b_id) VALUES (?, ?)', [a, b]);
  const [[conv]] = await pool.query('SELECT id FROM conversations WHERE user_a_id = ? AND user_b_id = ?', [a, b]);
  return conv.id;
}

export async function listConversations(req, res) {
  const me = req.user.id;
  const [rows] = await pool.query(
    `SELECT c.id,
            u.id AS user_id, u.name, u.avatar_url,
            m.content AS last_message, m.created_at AS last_at, m.sender_id AS last_sender_id,
            (SELECT COUNT(*) FROM messages x WHERE x.conversation_id = c.id AND x.sender_id <> ? AND x.read_at IS NULL) AS unread
     FROM conversations c
     JOIN users u ON u.id = IF(c.user_a_id = ?, c.user_b_id, c.user_a_id)
     LEFT JOIN messages m ON m.id = (SELECT MAX(id) FROM messages WHERE conversation_id = c.id)
     WHERE c.user_a_id = ? OR c.user_b_id = ?
     ORDER BY COALESCE(m.created_at, c.created_at) DESC`,
    [me, me, me, me]
  );
  res.json(rows.map((r) => ({ ...r, unread: Number(r.unread) })));
}

export async function getMessages(req, res) {
  const me = req.user.id;
  const other = Number(req.params.userId);
  if (other === me) return res.status(400).json({ error: 'Conversar sozinho é com o espelho.' });
  const [[otherUser]] = await pool.query('SELECT id, name, avatar_url FROM users WHERE id = ?', [other]);
  if (!otherUser) return res.status(404).json({ error: 'Careca não encontrado.' });

  const convId = await findOrCreateConversation(me, other);
  const afterId = Number(req.query.after) || 0;
  const [messages] = await pool.query(
    `SELECT id, sender_id, content, created_at FROM messages
     WHERE conversation_id = ? AND id > ? ORDER BY id LIMIT 200`,
    [convId, afterId]
  );
  await pool.query(
    'UPDATE messages SET read_at = NOW() WHERE conversation_id = ? AND sender_id <> ? AND read_at IS NULL',
    [convId, me]
  );
  await markMessagesRead(me, other);
  res.json({ user: otherUser, messages });
}

export async function sendMessage(req, res) {
  const me = req.user.id;
  const other = Number(req.params.userId);
  const content = req.body.content?.trim();
  if (!content) return res.status(400).json({ error: 'Mensagem vazia.' });
  if (content.length > 2000) return res.status(400).json({ error: 'Máximo de 2000 caracteres.' });
  if (other === me) return res.status(400).json({ error: 'Conversar sozinho é com o espelho.' });
  const [[exists]] = await pool.query('SELECT id FROM users WHERE id = ?', [other]);
  if (!exists) return res.status(404).json({ error: 'Careca não encontrado.' });

  const convId = await findOrCreateConversation(me, other);
  const [r] = await pool.query(
    'INSERT INTO messages (conversation_id, sender_id, content) VALUES (?, ?, ?)',
    [convId, me, content]
  );
  const [[msg]] = await pool.query('SELECT id, sender_id, content, created_at FROM messages WHERE id = ?', [r.insertId]);
  await notify({ userId: other, actorId: me, type: 'message', preview: content });
  res.status(201).json(msg);
}
