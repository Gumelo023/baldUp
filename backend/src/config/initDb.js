// Roda o schema.sql no MySQL: npm run db:init
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import { dbOptions } from './dbOptions.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaPath = path.resolve(__dirname, '../../database/schema.sql');

const conn = await mysql.createConnection({
  ...dbOptions,
  multipleStatements: true,
});

const sql = await fs.readFile(schemaPath, 'utf8');
await conn.query(sql);
await conn.end();
console.log('✨ Banco baldup criado e polido com sucesso!');
