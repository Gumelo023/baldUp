-- =========================================================
-- baldUp — schema inicial (MySQL 8+)
-- Rode com: npm run db:init (dentro de /backend)
-- ou: mysql -u root -p < backend/database/schema.sql
-- =========================================================

CREATE DATABASE IF NOT EXISTS baldup
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE baldup;

-- ---------- Usuários e perfil ----------
CREATE TABLE IF NOT EXISTS users (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  name             VARCHAR(100) NOT NULL,
  email            VARCHAR(150) NOT NULL UNIQUE,
  password_hash    VARCHAR(255) NOT NULL,
  role             ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  avatar_url       VARCHAR(500),
  bio              VARCHAR(300),
  bald_since       DATE COMMENT 'Desde quando é careca (tempo de careca)',
  shine_level      TINYINT UNSIGNED NOT NULL DEFAULT 5 COMMENT 'Nível de brilho de 1 a 10',
  shave_preference ENUM('gillete', 'maquininha', 'navalha'),
  is_banned        BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_shine CHECK (shine_level BETWEEN 1 AND 10),
  INDEX idx_users_pref (shave_preference)
);

-- ---------- Seguir ----------
CREATE TABLE IF NOT EXISTS follows (
  follower_id  INT NOT NULL,
  following_id INT NOT NULL,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (follower_id, following_id),
  FOREIGN KEY (follower_id)  REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (following_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------- Grupos e comunidades ----------
CREATE TABLE IF NOT EXISTS `groups` (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  description VARCHAR(500),
  cover_url   VARCHAR(500),
  owner_id    INT NOT NULL,
  is_private  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS group_members (
  group_id  INT NOT NULL,
  user_id   INT NOT NULL,
  role      ENUM('member', 'moderator', 'owner') NOT NULL DEFAULT 'member',
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (group_id, user_id),
  FOREIGN KEY (group_id) REFERENCES `groups`(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id)  REFERENCES users(id) ON DELETE CASCADE
);

-- ---------- Feed ----------
CREATE TABLE IF NOT EXISTS posts (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  group_id   INT NULL COMMENT 'NULL = feed geral',
  content    TEXT,
  image_url  VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id)  REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (group_id) REFERENCES `groups`(id) ON DELETE CASCADE,
  INDEX idx_posts_created (created_at)
);

CREATE TABLE IF NOT EXISTS post_likes (
  post_id    INT NOT NULL,
  user_id    INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (post_id, user_id),
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Reações engraçadas (uma por usuário por post)
CREATE TABLE IF NOT EXISTS post_reactions (
  post_id    INT NOT NULL,
  user_id    INT NOT NULL,
  type       ENUM('brilhou', 'reflexo', 'lustrado', 'cegou', 'vento_na_nuca') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (post_id, user_id),
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS comments (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  post_id    INT NOT NULL,
  user_id    INT NOT NULL,
  content    VARCHAR(1000) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------- Chat privado ----------
CREATE TABLE IF NOT EXISTS conversations (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_a_id  INT NOT NULL,
  user_b_id  INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_conversation (user_a_id, user_b_id),
  FOREIGN KEY (user_a_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (user_b_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS messages (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  conversation_id INT NOT NULL,
  sender_id       INT NOT NULL,
  content         TEXT NOT NULL,
  read_at         TIMESTAMP NULL,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id)       REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_messages_conv (conversation_id, created_at)
);

-- ---------- Moderação / Admin ----------
CREATE TABLE IF NOT EXISTS reports (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  reporter_id INT NOT NULL,
  target_type ENUM('user', 'post', 'comment', 'group') NOT NULL,
  target_id   INT NOT NULL,
  reason      VARCHAR(500) NOT NULL,
  status      ENUM('pendente', 'resolvido', 'descartado') NOT NULL DEFAULT 'pendente',
  resolved_by INT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (resolved_by) REFERENCES users(id) ON DELETE SET NULL
);

-- ---------- Notificações ----------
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

-- ---------- Esqueci minha senha ----------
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

-- ---------- Imagens guardadas no banco (UPLOAD_STORAGE=db, usado online) ----------
CREATE TABLE IF NOT EXISTS uploads (
  filename   VARCHAR(64) PRIMARY KEY,
  mime       VARCHAR(40) NOT NULL,
  data       MEDIUMBLOB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
