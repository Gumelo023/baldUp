import jwt from 'jsonwebtoken';
import { pool } from '../config/db.js';

function readToken(req) {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : null;
}

// Valida o token e confere no banco se o usuário existe, o papel atual e se não foi banido
async function loadUser(token) {
  const payload = jwt.verify(token, process.env.JWT_SECRET);
  const [[user]] = await pool.query('SELECT id, role, is_banned FROM users WHERE id = ?', [payload.id]);
  return user;
}

// Exige token JWT válido no header Authorization: Bearer <token>
export async function requireAuth(req, res, next) {
  const token = readToken(req);
  if (!token) return res.status(401).json({ error: 'Faça login para brilhar por aqui.' });
  let user;
  try {
    user = await loadUser(token);
  } catch (err) {
    if (err instanceof jwt.JsonWebTokenError) return res.status(401).json({ error: 'Sessão expirada. Entre de novo.' });
    return next(err);
  }
  if (!user) return res.status(401).json({ error: 'Sessão expirada. Entre de novo.' });
  if (user.is_banned) return res.status(403).json({ error: 'Conta suspensa pela moderação.' });
  req.user = { id: user.id, role: user.role };
  next();
}

// Lê o token se existir, mas não obriga (rotas públicas que mudam se você está logado)
export async function optionalAuth(req, res, next) {
  const token = readToken(req);
  if (token) {
    try {
      const user = await loadUser(token);
      if (user && !user.is_banned) req.user = { id: user.id, role: user.role };
    } catch { /* token inválido: segue como visitante */ }
  }
  next();
}

// Só admins passam
export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Área restrita aos carecas-chefes.' });
  }
  next();
}
