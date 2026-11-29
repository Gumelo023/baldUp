// Popula o banco com carecas de exemplo: npm run db:seed
// (rode antes o npm run db:init). Pode rodar de novo quando quiser:
// só os usuários @baldup.seed são apagados e recriados.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import { dbOptions } from './dbOptions.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const seedPath = path.resolve(__dirname, '../../database/seed.sql');

const conn = await mysql.createConnection({
  ...dbOptions,
  multipleStatements: true,
});

try {
  // As linhas de SQL_SAFE_UPDATES só servem para o Workbench (e nem todo MySQL na nuvem tem essa opção)
  const sql = (await fs.readFile(seedPath, 'utf8'))
    .split('\n')
    .filter((line) => !/SQL_SAFE_UPDATES/i.test(line))
    .join('\n');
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
