import mysql from 'mysql2/promise';
import 'dotenv/config';

// Pool de conexões com o MySQL
export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'baldup',
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: ['DATE'], // datas (ex.: bald_since) chegam como 'AAAA-MM-DD'
});
