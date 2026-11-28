import { pool } from '../config/db.js';

export const REACTIONS = ['brilhou', 'reflexo', 'lustrado', 'cegou', 'vento_na_nuca'];

// SELECT base dos posts com autor, contagem de curtidas/comentários e se eu curti
export const POST_SELECT = `
  SELECT p.id, p.content, p.image_url, p.group_id, p.created_at,
         u.id AS author_id, u.name AS author_name, u.avatar_url AS author_avatar,
         (SELECT COUNT(*) FROM post_likes l WHERE l.post_id = p.id) AS likes,
         (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments,
         EXISTS(SELECT 1 FROM post_likes l WHERE l.post_id = p.id AND l.user_id = ?) AS liked_by_me
  FROM posts p JOIN users u ON u.id = p.user_id`;

// Acrescenta contagem de reações e a minha reação em cada post
export async function withReactions(posts, userId) {
  if (!posts.length) return posts;
  const ids = posts.map((p) => p.id);
  const [rows] = await pool.query(
    `SELECT post_id, type, COUNT(*) AS total, MAX(user_id = ?) AS mine
     FROM post_reactions WHERE post_id IN (?) GROUP BY post_id, type`,
    [userId || 0, ids]
  );
  const byPost = {};
  for (const r of rows) {
    byPost[r.post_id] ??= { reactions: {}, my_reaction: null };
    byPost[r.post_id].reactions[r.type] = Number(r.total);
    if (Number(r.mine)) byPost[r.post_id].my_reaction = r.type;
  }
  return posts.map((p) => ({
    ...p,
    likes: Number(p.likes),
    comments: Number(p.comments),
    liked_by_me: Boolean(p.liked_by_me),
    reactions: byPost[p.id]?.reactions || {},
    my_reaction: byPost[p.id]?.my_reaction || null,
  }));
}
