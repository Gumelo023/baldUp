-- baldUp: imagens guardadas no banco (UPLOAD_STORAGE=db, usado online no Render)
-- Rode no MySQL Workbench se o seu banco foi criado antes desta mudança.
USE baldup;

CREATE TABLE IF NOT EXISTS uploads (
  filename   VARCHAR(64) PRIMARY KEY,
  mime       VARCHAR(40) NOT NULL,
  data       MEDIUMBLOB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
