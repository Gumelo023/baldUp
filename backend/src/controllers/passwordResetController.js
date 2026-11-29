import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { pool } from '../config/db.js';
import { sendMail } from '../services/mailer.js';

const EXPIRES_MINUTES = 60;
const COOLDOWN_SECONDS = 60; // evita spam de e-mail para a mesma conta

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

// Mesma resposta exista ou não a conta, para ninguém descobrir e-mails cadastrados
const GENERIC_OK = {
  message: 'Se esse e-mail estiver cadastrado, um link para criar uma nova senha chega em instantes. Confira o spam também!',
};

export async function forgotPassword(req, res) {
  const email = req.body.email?.trim();
  if (!email) return res.status(400).json({ error: 'Informe o seu e-mail.' });

  const [rows] = await pool.query('SELECT id, name, is_banned FROM users WHERE email = ?', [email]);
  const user = rows[0];
  if (!user || user.is_banned) return res.json(GENERIC_OK);

  const [recent] = await pool.query(
    'SELECT id FROM password_resets WHERE user_id = ? AND created_at > NOW() - INTERVAL ? SECOND',
    [user.id, COOLDOWN_SECONDS]
  );
  if (recent.length) return res.json(GENERIC_OK);

  // Um link vale por vez: invalida os anteriores
  await pool.query('UPDATE password_resets SET used_at = NOW() WHERE user_id = ? AND used_at IS NULL', [user.id]);

  const token = crypto.randomBytes(32).toString('hex');
  await pool.query(
    'INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, NOW() + INTERVAL ? MINUTE)',
    [user.id, hashToken(token), EXPIRES_MINUTES]
  );

  const frontend = (process.env.FRONTEND_URL || process.env.RENDER_EXTERNAL_URL || 'http://localhost:5173').split(',')[0].replace(/\/$/, '');
  const link = `${frontend}/redefinir-senha?token=${token}`;
  const firstName = user.name.split(' ')[0];

  try {
    await sendMail({
      to: email,
      subject: '✨ Bora dar um novo brilho na sua senha',
      text:
        `Oi, ${firstName}!\n\n` +
        `Alguém (esperamos que você) pediu para trocar a senha do baldUp.\n` +
        `Clique no link para criar uma nova (vale por ${EXPIRES_MINUTES} minutos):\n\n${link}\n\n` +
        `Se não foi você, é só ignorar: sua senha continua lisinha do jeito que está.\n\n` +
        `Equipe baldUp, zero fios e muito brilho 🌟`,
      html: `
        <div style="font-family:Arial,sans-serif;background:#FFF8E7;padding:24px;color:#111111">
          <div style="max-width:480px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px;border:2px solid #F5B700">
            <h1 style="margin:0 0 8px;font-size:22px">Oi, ${escapeHtml(firstName)}! ✨</h1>
            <p>Alguém (esperamos que você) pediu para trocar a senha do <b>baldUp</b>.</p>
            <p>O link vale por ${EXPIRES_MINUTES} minutos, mais rápido que fio crescendo na sua cabeça.</p>
            <p style="text-align:center;margin:28px 0">
              <a href="${link}" style="background:#F5B700;color:#111111;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:bold">Criar nova senha</a>
            </p>
            <p style="font-size:13px;color:#555">Se não foi você, é só ignorar: sua senha continua lisinha do jeito que está.</p>
          </div>
        </div>`,
    });
  } catch (err) {
    console.error('Falha ao enviar e-mail de redefinição:', err.message);
    return res.status(500).json({ error: 'Não consegui mandar o e-mail agora. Tenta de novo daqui a pouco.' });
  }

  res.json(GENERIC_OK);
}

async function findValidReset(token) {
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return null;
  const [rows] = await pool.query(
    `SELECT id, user_id FROM password_resets
     WHERE token_hash = ? AND used_at IS NULL AND expires_at > NOW()`,
    [hashToken(token)]
  );
  return rows[0] || null;
}

const INVALID = { error: 'Esse link expirou ou já foi usado. Peça um novo, que sai rapidinho.' };

// O frontend usa para avisar logo de cara se o link não vale mais
export async function checkResetToken(req, res) {
  const reset = await findValidReset(req.query.token);
  if (!reset) return res.status(400).json(INVALID);
  res.json({ valid: true });
}

export async function resetPassword(req, res) {
  const { token, password } = req.body;
  if (!password || password.length < 6) {
    return res.status(400).json({ error: 'A senha precisa de pelo menos 6 caracteres.' });
  }
  const reset = await findValidReset(token);
  if (!reset) return res.status(400).json(INVALID);

  // Marca como usado antes de trocar, assim o mesmo link não funciona duas vezes
  const [mark] = await pool.query(
    'UPDATE password_resets SET used_at = NOW() WHERE id = ? AND used_at IS NULL',
    [reset.id]
  );
  if (!mark.affectedRows) return res.status(400).json(INVALID);

  const hash = await bcrypt.hash(password, 10);
  await pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [hash, reset.user_id]);
  res.json({ message: 'Senha nova, brilho novo! Agora é só entrar.' });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
