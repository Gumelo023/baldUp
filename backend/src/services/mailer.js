import nodemailer from 'nodemailer';

// Com SMTP_HOST no .env, manda e-mail de verdade.
// Sem SMTP_HOST (modo dev), só mostra o conteúdo no console do backend.
let transporter = null;
if (process.env.SMTP_HOST) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

export async function sendMail({ to, subject, text, html }) {
  if (!transporter) {
    console.log('\n📧 [modo dev: sem SMTP configurado, o e-mail não foi enviado]');
    console.log(`   Para: ${to}\n   Assunto: ${subject}\n\n${text}\n`);
    return;
  }
  await transporter.sendMail({
    from: process.env.MAIL_FROM || 'baldUp <nao-responda@baldup.com>',
    to, subject, text, html,
  });
}
