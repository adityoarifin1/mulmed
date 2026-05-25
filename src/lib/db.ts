import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

(pool as Pool & { execute?: (sql: string, params?: unknown[]) => Promise<[unknown[]]> }).execute = async (
  sql: string,
  params: unknown[] = [],
) => {
  const result = await pool.query(sql, params);
  return [result.rows] as [unknown[]];
};

const db = {
  execute: async (sql: string, params: unknown[] = []) => {
    const result = await pool.query(sql, params);
    return [result.rows] as [unknown[]];
  },
};

export default db;
export { pool };
