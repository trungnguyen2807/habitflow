import fs from 'node:fs/promises'
import { pool } from './db.js'

if (!process.argv.includes('--confirm')) {
  console.error('Reset cancelled. Run with --confirm to erase and restore demo data.')
  process.exit(1)
}

const client = await pool.connect()

try {
  const seedSql = await fs.readFile(new URL('./seed.sql', import.meta.url), 'utf8')
  await client.query('BEGIN')
  await client.query('TRUNCATE TABLE habits RESTART IDENTITY CASCADE')
  await client.query(seedSql)
  await client.query('COMMIT')
  console.log('Database reset complete: original demo habits and progress restored.')
} catch (error) {
  await client.query('ROLLBACK')
  console.error('Database reset failed:', error.message)
  process.exitCode = 1
} finally {
  client.release()
  await pool.end()
}
