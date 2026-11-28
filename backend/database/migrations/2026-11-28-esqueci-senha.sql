-- =========================================================
-- Migração: esqueci minha senha (2026-11-28)
-- Para quem JÁ tem o banco baldup criado. Rode uma vez:
--   Workbench: abra este arquivo e execute (⚡)
--   Terminal:  mysql -u root -p baldup < backend/database/migrations/2026-11-28-esqueci-senha.sql
-- (Rodar `npm run db:init` de novo também funciona: só cria o que falta.)
-- =========================================================
USE baldup;

CREATE TABLE IF NOT EXISTS password_resets (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  token_hash CHAR(64) NOT NULL COMMENT 'SHA-256 do token; o token puro só vai no e-mail',
  expires_at DATETIME NOT NULL,
  used_at    DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE INDEX idx_reset_token (token_hash),
  INDEX idx_reset_user (user_id, created_at)
);
