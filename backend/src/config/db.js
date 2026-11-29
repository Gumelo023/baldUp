import mysql from 'mysql2/promise';
import { dbOptions } from './dbOptions.js';

// Pool de conexões com o MySQL
export const pool = mysql.createPool({
  ...dbOptions,
  database: process.env.DB_NAME || 'baldup',
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 2,
  idleTimeout: 60000, // fecha conexões paradas antes do banco na nuvem derrubar
  enableKeepAlive: true,
  dateStrings: ['DATE'], // datas (ex.: bald_since) chegam como 'AAAA-MM-DD'
});
