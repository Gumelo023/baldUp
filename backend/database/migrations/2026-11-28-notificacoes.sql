-- =========================================================
-- Migração: notificações (2026-11-28)
-- Para quem JÁ tem o banco baldup criado. Rode uma vez:
--   Workbench: abra este arquivo e execute (⚡)
--   Terminal:  mysql -u root -p baldup < backend/database/migrations/2026-11-28-notificacoes.sql
-- (Rodar `npm run db:init` de novo também funciona: só cria o que falta.)
-- =========================================================
USE baldup;

CREATE TABLE IF NOT EXISTS notifications (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  user_id       INT NOT NULL COMMENT 'Quem recebe',
  actor_id      INT NOT NULL COMMENT 'Quem fez a ação',
  type          ENUM('like', 'reaction', 'comment', 'follow', 'message') NOT NULL,
  post_id       INT NULL,
  reaction_type VARCHAR(20) NULL,
  preview       VARCHAR(140) NULL COMMENT 'Trecho do comentário ou da mensagem',
  read_at       TIMESTAMP NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id)  REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (actor_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (post_id)  REFERENCES posts(id) ON DELETE CASCADE,
  INDEX idx_notif_user (user_id, read_at, created_at)
);
