import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

const db = {
  execute: async (sql: string, params: unknown[] = []) => {
    const result = await pool.query(sql, params);
    return [result.rows] as [unknown[]];
  },
};

export default db;
