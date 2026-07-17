import { pool } from './db.js'

if (!process.argv.includes('--confirm')) {
  console.error('Clear cancelled. Run with --confirm to erase all habits and check-ins.')
  process.exit(1)
}

try {
  await pool.query('TRUNCATE TABLE habits RESTART IDENTITY CASCADE')
  console.log('Database cleared: there are no habits or check-ins.')
} catch (error) {
  console.error('Database clear failed:', error.message)
  process.exitCode = 1
} finally {
  await pool.end()
}
