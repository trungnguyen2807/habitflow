import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'node:url'
import 'dotenv/config'
import { initializeDatabase, query } from './db.js'
import { calculateStreak } from './streak.js'

const app = express()
const port = Number(process.env.PORT || 3001)
app.use(cors())
app.use(express.json())

const mapHabit = row => ({
  id: Number(row.id), name: row.name, description: row.description, category: row.category,
  time: row.reminder_time?.slice(0, 5) || '', goalDays: row.goal_days,
  completed: Boolean(row.completed), streak: Number(row.streak || 0), bestStreak: Number(row.best_streak || 0),
})

const habitWithStatsSql = `
  SELECT h.*,
    EXISTS(SELECT 1 FROM checkins today WHERE today.habit_id = h.id AND today.checkin_date = CURRENT_DATE) completed,
    COALESCE(array_agg(c.checkin_date ORDER BY c.checkin_date) FILTER (WHERE c.id IS NOT NULL), '{}') checkin_dates
  FROM habits h LEFT JOIN checkins c ON c.habit_id = h.id
  WHERE h.active = TRUE
  GROUP BY h.id`

function addStreak(row) {
  const streak = calculateStreak(row.checkin_dates || [])
  return mapHabit({ ...row, streak: streak.current, best_streak: streak.best })
}

app.get('/api/health', async (_req, res, next) => {
  try { await query('SELECT 1'); res.json({ status: 'ok' }) } catch (error) { next(error) }
})

app.get('/api/habits', async (_req, res, next) => {
  try {
    const { rows } = await query(`${habitWithStatsSql} ORDER BY h.created_at`)
    res.json(rows.map(addStreak))
  } catch (error) { next(error) }
})

app.get('/api/habits/:id', async (req, res, next) => {
  try {
    const { rows } = await query(`
      SELECT h.*,
        EXISTS(SELECT 1 FROM checkins today WHERE today.habit_id=h.id AND today.checkin_date=CURRENT_DATE) completed,
        COALESCE(array_agg(c.checkin_date ORDER BY c.checkin_date) FILTER (WHERE c.id IS NOT NULL), '{}') checkin_dates
      FROM habits h LEFT JOIN checkins c ON c.habit_id=h.id
      WHERE h.active=TRUE AND h.id=$1 GROUP BY h.id`, [req.params.id])
    if (!rows[0]) return res.status(404).json({ message: 'Habit not found' })
    const { rows: checkins } = await query('SELECT checkin_date FROM checkins WHERE habit_id = $1 ORDER BY checkin_date DESC LIMIT 365', [req.params.id])
    res.json({ ...addStreak(rows[0]), checkins: checkins.map(row => row.checkin_date) })
  } catch (error) { next(error) }
})

app.post('/api/habits', async (req, res, next) => {
  const { name, description = '', category = 'productivity', time = null, goalDays = [1,2,3,4,5,6,0] } = req.body
  if (!name?.trim()) return res.status(400).json({ message: 'Habit name is required' })
  if (!Array.isArray(goalDays) || goalDays.some(day => !Number.isInteger(day) || day < 0 || day > 6)) return res.status(400).json({ message: 'Invalid repeat days' })
  try {
    const { rows } = await query('INSERT INTO habits(name, description, category, reminder_time, goal_days) VALUES ($1,$2,$3,$4,$5) RETURNING *', [name.trim(), description.trim(), category, time || null, goalDays])
    res.status(201).json(mapHabit({ ...rows[0], completed: false, streak: 0, best_streak: 0 }))
  } catch (error) { next(error) }
})

app.patch('/api/habits/:id', async (req, res, next) => {
  const { name, description, category, time, goalDays } = req.body
  try {
    const { rows } = await query(`UPDATE habits SET name=COALESCE($1,name), description=COALESCE($2,description), category=COALESCE($3,category), reminder_time=COALESCE($4,reminder_time), goal_days=COALESCE($5,goal_days) WHERE id=$6 RETURNING *`, [name?.trim(), description?.trim(), category, time, goalDays, req.params.id])
    if (!rows[0]) return res.status(404).json({ message: 'Habit not found' })
    res.json(mapHabit(rows[0]))
  } catch (error) { next(error) }
})

app.delete('/api/habits/:id', async (req, res, next) => {
  try {
    const result = await query('UPDATE habits SET active=FALSE WHERE id=$1', [req.params.id])
    if (!result.rowCount) return res.status(404).json({ message: 'Habit not found' })
    res.status(204).end()
  } catch (error) { next(error) }
})

app.post('/api/habits/:id/checkins', async (req, res, next) => {
  try {
    const { rows: habits } = await query('SELECT id FROM habits WHERE id=$1 AND active=TRUE', [req.params.id])
    if (!habits[0]) return res.status(404).json({ message: 'Habit not found' })
    await query('INSERT INTO checkins(habit_id, checkin_date) VALUES ($1, CURRENT_DATE) ON CONFLICT DO NOTHING', [req.params.id])
    const { rows } = await query('SELECT checkin_date FROM checkins WHERE habit_id=$1 ORDER BY checkin_date', [req.params.id])
    res.status(201).json({ completed: true, ...calculateStreak(rows.map(row => row.checkin_date)) })
  } catch (error) { next(error) }
})

app.delete('/api/habits/:id/checkins', async (req, res, next) => {
  try {
    await query('DELETE FROM checkins WHERE habit_id=$1 AND checkin_date=CURRENT_DATE', [req.params.id])
    const { rows } = await query('SELECT checkin_date FROM checkins WHERE habit_id=$1 ORDER BY checkin_date', [req.params.id])
    res.json({ completed: false, ...calculateStreak(rows.map(row => row.checkin_date)) })
  } catch (error) { next(error) }
})

app.get('/api/statistics', async (_req, res, next) => {
  try {
    const { rows: totals } = await query(`SELECT COUNT(*) FILTER (WHERE checkin_date=CURRENT_DATE)::int completed_today, COUNT(*) FILTER (WHERE checkin_date >= date_trunc('month', CURRENT_DATE))::int checkins_month FROM checkins`)
    const { rows: active } = await query('SELECT COUNT(*)::int count FROM habits WHERE active=TRUE AND EXTRACT(DOW FROM CURRENT_DATE)=ANY(goal_days)')
    const { rows: daily } = await query(`
      SELECT day::date, COUNT(c.id)::int completed, COUNT(h.id)::int due
      FROM generate_series(CURRENT_DATE-6, CURRENT_DATE, '1 day') day
      LEFT JOIN habits h ON h.active=TRUE AND EXTRACT(DOW FROM day)=ANY(h.goal_days)
      LEFT JOIN checkins c ON c.habit_id=h.id AND c.checkin_date=day
      GROUP BY day ORDER BY day`)
    const { rows: perHabit } = await query(`
      WITH month_days AS (
        SELECT day::date FROM generate_series(date_trunc('month', CURRENT_DATE), CURRENT_DATE, '1 day') day
      )
      SELECT h.id, COUNT(c.id)::int checkins, COUNT(d.day)::int due,
        CASE WHEN COUNT(d.day)=0 THEN 0 ELSE ROUND(COUNT(c.id)::numeric / COUNT(d.day) * 100)::int END completion_rate
      FROM habits h
      LEFT JOIN month_days d ON EXTRACT(DOW FROM d.day)=ANY(h.goal_days)
      LEFT JOIN checkins c ON c.habit_id=h.id AND c.checkin_date=d.day
      WHERE h.active=TRUE
      GROUP BY h.id ORDER BY h.created_at`)
    const due = active[0].count
    res.json({ ...totals[0], dueToday: due, completionToday: due ? Math.round(totals[0].completed_today / due * 100) : 0, daily, perHabit })
  } catch (error) { next(error) }
})

if (process.env.NODE_ENV === 'production') {
  const distPath = fileURLToPath(new URL('../dist', import.meta.url))
  app.use(express.static(distPath))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next()
    res.sendFile('index.html', { root: distPath })
  })
}

app.use('/api', (_req, res) => res.status(404).json({ message: 'API route not found' }))

app.use((error, _req, res, _next) => {
  console.error(error)
  const unavailable = ['ECONNREFUSED', '3D000'].includes(error.code)
  res.status(unavailable ? 503 : 500).json({ message: unavailable ? 'Database is not ready' : 'Server error' })
})

async function start() {
  await initializeDatabase()
  app.listen(port, () => console.log(`HabitFlow listening on http://localhost:${port}`))
}

start().catch((error) => {
  console.error('Failed to start HabitFlow:', error)
  process.exit(1)
})
