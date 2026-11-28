import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../config/db.js';

export const USER_FIELDS = `id, name, email, role, avatar_url, bio, bald_since, shine_level, shave_preference`;

function signToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

async function findUser(id) {
  const [rows] = await pool.query(`SELECT ${USER_FIELDS} FROM users WHERE id = ?`, [id]);
  return rows[0] || null;
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ error: 'Nome, e-mail e senha são obrigatórios.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'A senha precisa de pelo menos 6 caracteres.' });
  }
  const [exists] = await pool.query('SELECT id FROM users WHERE email = ?', [email.trim()]);
  if (exists.length) return res.status(409).json({ error: 'E-mail já cadastrado.' });

  const hash = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
    [name.trim(), email.trim(), hash]
  );
  const user = await findUser(result.insertId);
  res.status(201).json({ user, token: signToken(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const [rows] = await pool.query('SELECT id, password_hash, is_banned FROM users WHERE email = ?', [email]);
  const row = rows[0];
  if (!row || !(await bcrypt.compare(password || '', row.password_hash))) {
    return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
  }
  if (row.is_banned) return res.status(403).json({ error: 'Conta suspensa pela moderação.' });
  const user = await findUser(row.id);
  res.json({ user, token: signToken(user) });
}

export async function me(req, res) {
  const user = await findUser(req.user.id);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' });
  res.json(user);
}
