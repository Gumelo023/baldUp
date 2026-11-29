import fs from 'node:fs';
import 'dotenv/config';

// Opções de conexão com o MySQL, iguais para o servidor e os scripts (db:init, db:seed).
// Bancos na nuvem (ex.: TiDB Cloud) exigem SSL: use DB_SSL=true.
// O certificado do servidor é validado com as autoridades padrão do sistema.
// Se o provedor usar um CA próprio, cole o conteúdo em DB_SSL_CA (ou o caminho em
// DB_SSL_CA_FILE); em último caso, DB_SSL_REJECT_UNAUTHORIZED=false desliga a validação.
function sslOptions() {
  if (process.env.DB_SSL !== 'true') return undefined;
  let ca = process.env.DB_SSL_CA;
  if (!ca && process.env.DB_SSL_CA_FILE) ca = fs.readFileSync(process.env.DB_SSL_CA_FILE, 'utf8');
  if (ca) return { ca: ca.replace(/\\n/g, '\n'), rejectUnauthorized: true };
  return { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false' };
}

export const dbOptions = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  ssl: sslOptions(),
};
