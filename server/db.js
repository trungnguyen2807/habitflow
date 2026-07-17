import pg from 'pg'
import fs from 'node:fs/promises'
import 'dotenv/config'

const { Pool } = pg
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false,
})

export const query = (text, params) => pool.query(text, params)

export async function initializeDatabase() {
  const schema = await fs.readFile(new URL('./schema.sql', import.meta.url), 'utf8')
  await pool.query(schema)
}
