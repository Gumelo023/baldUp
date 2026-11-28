import { pool } from '../config/db.js';

// "Brilhos" = curtidas + reações que um careca recebeu nos posts dele,
// sem contar as que ele deu em si mesmo (nada de se autolustrar).
const BRILHOS_SQL = (since) => `
  (SELECT COUNT(*) FROM post_likes l JOIN posts p ON p.id = l.post_id
     WHERE p.user_id = u.id AND l.user_id <> u.id${since ? ' AND l.created_at >= ?' : ''})
  + (SELECT COUNT(*) FROM post_reactions r JOIN posts p ON p.id = r.post_id
     WHERE p.user_id = u.id AND r.user_id <> u.id${since ? ' AND r.created_at >= ?' : ''})`;

const PREFS = ['gillete', 'maquininha', 'navalha'];
const RANKING_SIZE = 50;

// GET /ranking?period=geral|semana&pref=gillete|maquininha|navalha
// Devolve o top 50 e a posição de quem está logado (mesmo fora do top).
export async function ranking(req, res) {
  const semana = req.query.period === 'semana';
  const pref = PREFS.includes(req.query.pref) ? req.query.pref : null;
  const since = semana ? new Date(Date.now() - 7 * 24 * 3600 * 1000) : null;

  const params = since ? [since, since] : [];
  if (pref) params.push(pref);
  params.push(RANKING_SIZE, req.user.id);

  const [rows] = await pool.query(
    `SELECT * FROM (
       SELECT t.*, ROW_NUMBER() OVER (ORDER BY t.brilhos DESC, t.shine_level DESC, t.id ASC) AS position
       FROM (
         SELECT u.id, u.name, u.avatar_url, u.shine_level, u.shave_preference, ${BRILHOS_SQL(since)} AS brilhos
         FROM users u
         WHERE u.is_banned = FALSE${pref ? ' AND u.shave_preference = ?' : ''}
       ) t
     ) r
     WHERE r.position <= ? OR r.id = ?
     ORDER BY r.position`,
    params
  );

  const list = rows.map((r) => ({ ...r, brilhos: Number(r.brilhos), position: Number(r.position) }));
  res.json({
    period: semana ? 'semana' : 'geral',
    pref,
    top: list.filter((r) => r.position <= RANKING_SIZE),
    me: list.find((r) => r.id === req.user.id) || null,
  });
}

// ---------- Selos e conquistas ----------
// Calculados na hora a partir dos dados que já existem: não precisa de tabela nova.
// Cada selo tem uma meta (target) e uma função que diz quanto o careca já tem.
function mesesDeCareca(baldSince) {
  if (!baldSince) return 0;
  return Math.max(0, Math.floor((Date.now() - new Date(`${baldSince}T00:00:00`)) / (30.44 * 24 * 3600 * 1000)));
}

const veterano = (pref) => (s) => (s.shave_preference === pref ? Math.min(s.meses, 12) : 0);

export const BADGES = [
  { id: 'primeiro_post', emoji: '🐣', name: 'Primeiro Reflexo', description: 'Publicou o primeiro post.', target: 1, value: (s) => s.posts },
  { id: 'tagarela', emoji: '📣', name: 'Tagarela Lustroso', description: 'Publicou 25 posts.', target: 25, value: (s) => s.posts },
  { id: 'faisca', emoji: '✨', name: 'Primeira Faísca', description: 'Recebeu 10 brilhos (curtidas + reações).', target: 10, value: (s) => s.brilhos },
  { id: 'farol', emoji: '🗼', name: 'Farol Ambulante', description: 'Recebeu 100 brilhos.', target: 100, value: (s) => s.brilhos },
  { id: 'sol', emoji: '☀️', name: 'Eclipse Total', description: 'Recebeu 1000 brilhos. Óculos escuros obrigatórios.', target: 1000, value: (s) => s.brilhos },
  { id: 'comentarista', emoji: '💬', name: 'Comentarista de Cúpula', description: 'Fez 20 comentários.', target: 20, value: (s) => s.comments },
  { id: 'reagente', emoji: '🧽', name: 'Lustrador Oficial', description: 'Reagiu a 50 posts de outros carecas.', target: 50, value: (s) => s.reactions_given },
  { id: 'influencareca', emoji: '👑', name: 'Influencareca', description: 'Conquistou 10 seguidores.', target: 10, value: (s) => s.followers },
  { id: 'enturmado', emoji: '🫂', name: 'Careca Enturmado', description: 'Entrou em 3 grupos.', target: 3, value: (s) => s.groups },
  { id: 'ofuscante', emoji: '😎', name: 'Ofuscante', description: 'Chegou ao nível de brilho 10.', target: 10, value: (s) => s.shine_level },
  { id: 'veterano_navalha', emoji: '🔪', name: 'Veterano da Navalha', description: 'Prefere navalha e é careca há 1 ano ou mais.', target: 12, value: veterano('navalha') },
  { id: 'mestre_gillete', emoji: '🪒', name: 'Mestre da Gillete', description: 'Prefere gillete e é careca há 1 ano ou mais.', target: 12, value: veterano('gillete') },
  { id: 'rei_maquininha', emoji: '⚡', name: 'Rei da Maquininha', description: 'Prefere maquininha e é careca há 1 ano ou mais.', target: 12, value: veterano('maquininha') },
  { id: 'lenda', emoji: '🏛️', name: 'Lenda Polida', description: 'Careca há 5 anos ou mais.', target: 60, value: (s) => s.meses },
];

export async function userStats(userId) {
  const [[row]] = await pool.query(
    `SELECT u.shine_level, u.shave_preference, u.bald_since,
       (SELECT COUNT(*) FROM posts WHERE user_id = u.id) AS posts,
       ${BRILHOS_SQL(false)} AS brilhos,
       (SELECT COUNT(*) FROM comments WHERE user_id = u.id) AS comments,
       (SELECT COUNT(*) FROM post_reactions r JOIN posts p ON p.id = r.post_id
          WHERE r.user_id = u.id AND p.user_id <> u.id) AS reactions_given,
       (SELECT COUNT(*) FROM follows WHERE following_id = u.id) AS followers,
       (SELECT COUNT(*) FROM group_members WHERE user_id = u.id) AS \`groups\`
     FROM users u WHERE u.id = ?`,
    [userId]
  );
  if (!row) return null;
  return {
    shine_level: Number(row.shine_level),
    shave_preference: row.shave_preference,
    meses: mesesDeCareca(row.bald_since),
    posts: Number(row.posts),
    brilhos: Number(row.brilhos),
    comments: Number(row.comments),
    reactions_given: Number(row.reactions_given),
    followers: Number(row.followers),
    groups: Number(row.groups),
  };
}

// GET /users/:id/badges
export async function userBadges(req, res) {
  const stats = await userStats(req.params.id);
  if (!stats) return res.status(404).json({ error: 'Careca não encontrado.' });
  const badges = BADGES.map(({ value, ...b }) => {
    const progress = Math.min(value(stats), b.target);
    return { ...b, progress, earned: progress >= b.target };
  });
  res.json({ brilhos: stats.brilhos, earned: badges.filter((b) => b.earned).length, badges });
}
