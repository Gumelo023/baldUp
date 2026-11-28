import { pool } from '../config/db.js';
import { POST_SELECT, REACTIONS, withReactions } from './postHelpers.js';
import { notifyPostOwner, unnotifyPostOwner } from './notificationController.js';

export { REACTIONS };

// Feed geral: posts fora de grupos. ?following=1 mostra só quem eu sigo (+ meus)
export async function listFeed(req, res) {
  const userId = req.user?.id || 0;
  const onlyFollowing = req.query.following === '1' && userId;
  const [rows] = await pool.query(
    `${POST_SELECT}
     WHERE p.group_id IS NULL AND u.is_banned = FALSE
     ${onlyFollowing ? 'AND (p.user_id = ? OR p.user_id IN (SELECT following_id FROM follows WHERE follower_id = ?))' : ''}
     ORDER BY p.created_at DESC LIMIT 50`,
    onlyFollowing ? [userId, userId, userId] : [userId]
  );
  res.json(await withReactions(rows, userId));
}

export async function listUserPosts(req, res) {
  const userId = req.user?.id || 0;
  const [rows] = await pool.query(
    `${POST_SELECT} WHERE p.user_id = ? AND p.group_id IS NULL ORDER BY p.created_at DESC LIMIT 50`,
    [userId, req.params.id]
  );
  res.json(await withReactions(rows, userId));
}

export async function createPost(req, res) {
  const { content, image_url, group_id } = req.body;
  if (!content?.trim() && !image_url) return res.status(400).json({ error: 'Post vazio não brilha.' });
  if (content && content.length > 2000) return res.status(400).json({ error: 'Máximo de 2000 caracteres.' });

  if (group_id) {
    const [m] = await pool.query('SELECT 1 FROM group_members WHERE group_id = ? AND user_id = ?', [group_id, req.user.id]);
    if (!m.length) return res.status(403).json({ error: 'Entre no grupo para postar nele.' });
  }
  const [r] = await pool.query(
    'INSERT INTO posts (user_id, content, image_url, group_id) VALUES (?, ?, ?, ?)',
    [req.user.id, content?.trim() || null, image_url || null, group_id || null]
  );
  const [rows] = await pool.query(`${POST_SELECT} WHERE p.id = ?`, [req.user.id, r.insertId]);
  res.status(201).json((await withReactions(rows, req.user.id))[0]);
}

export async function deletePost(req, res) {
  const [rows] = await pool.query('SELECT user_id FROM posts WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Post não encontrado.' });
  if (rows[0].user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Esse post não é seu.' });
  }
  await pool.query('DELETE FROM posts WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
}

export async function toggleLike(req, res) {
  const [r] = await pool.query('DELETE FROM post_likes WHERE post_id = ? AND user_id = ?', [req.params.id, req.user.id]);
  if (!r.affectedRows) {
    await pool.query('INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)', [req.params.id, req.user.id]);
    await notifyPostOwner({ postId: req.params.id, actorId: req.user.id, type: 'like' });
  } else {
    await unnotifyPostOwner({ postId: req.params.id, actorId: req.user.id, type: 'like' });
  }
  const [[{ likes }]] = await pool.query('SELECT COUNT(*) AS likes FROM post_likes WHERE post_id = ?', [req.params.id]);
  res.json({ liked: !r.affectedRows, likes: Number(likes) });
}

// Reagir com o mesmo tipo de novo remove a reação
export async function react(req, res) {
  const { type } = req.body;
  if (!REACTIONS.includes(type)) return res.status(400).json({ error: 'Reação inválida.', valid: REACTIONS });
  const [r] = await pool.query(
    'DELETE FROM post_reactions WHERE post_id = ? AND user_id = ? AND type = ?',
    [req.params.id, req.user.id, type]
  );
  if (!r.affectedRows) {
    await pool.query(
      `INSERT INTO post_reactions (post_id, user_id, type) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE type = VALUES(type)`,
      [req.params.id, req.user.id, type]
    );
    await notifyPostOwner({ postId: req.params.id, actorId: req.user.id, type: 'reaction', reactionType: type });
  } else {
    await unnotifyPostOwner({ postId: req.params.id, actorId: req.user.id, type: 'reaction' });
  }
  const [post] = await withReactions([{ id: Number(req.params.id) }], req.user.id);
  res.json({ reactions: post.reactions, my_reaction: post.my_reaction });
}

export async function listComments(req, res) {
  const [rows] = await pool.query(
    `SELECT c.id, c.content, c.created_at, u.id AS author_id, u.name AS author_name, u.avatar_url AS author_avatar
     FROM comments c JOIN users u ON u.id = c.user_id
     WHERE c.post_id = ? ORDER BY c.created_at`,
    [req.params.id]
  );
  res.json(rows);
}

export async function addComment(req, res) {
  const content = req.body.content?.trim();
  if (!content) return res.status(400).json({ error: 'Comentário vazio.' });
  if (content.length > 1000) return res.status(400).json({ error: 'Máximo de 1000 caracteres.' });
  const [r] = await pool.query(
    'INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)',
    [req.params.id, req.user.id, content]
  );
  const [[comment]] = await pool.query(
    `SELECT c.id, c.content, c.created_at, u.id AS author_id, u.name AS author_name, u.avatar_url AS author_avatar
     FROM comments c JOIN users u ON u.id = c.user_id WHERE c.id = ?`,
    [r.insertId]
  );
  await notifyPostOwner({ postId: req.params.id, actorId: req.user.id, type: 'comment', preview: content });
  res.status(201).json(comment);
}

export async function deleteComment(req, res) {
  const [rows] = await pool.query('SELECT user_id FROM comments WHERE id = ?', [req.params.commentId]);
  if (!rows.length) return res.status(404).json({ error: 'Comentário não encontrado.' });
  if (rows[0].user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Esse comentário não é seu.' });
  }
  await pool.query('DELETE FROM comments WHERE id = ?', [req.params.commentId]);
  res.json({ ok: true });
}
