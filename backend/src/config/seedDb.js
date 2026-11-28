// Popula o banco com carecas de exemplo: npm run db:seed
// (rode antes o npm run db:init). Pode rodar de novo quando quiser:
// só os usuários @baldup.seed são apagados e recriados.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import 'dotenv/config';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const seedPath = path.resolve(__dirname, '../../database/seed.sql');

const conn = await mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true,
});

try {
  const sql = await fs.readFile(seedPath, 'utf8');
  await conn.query(sql);
  console.log('✨ Carecas de exemplo prontos! Entre com lustroso@baldup.seed / careca123');
  console.log('   (admin de exemplo: lisandro@baldup.seed / careca123)');
} catch (err) {
  console.error('💥 Não deu pra polir o banco:', err.message);
  console.error('   Rodou o npm run db:init antes?');
  process.exitCode = 1;
} finally {
  await conn.end();
}
