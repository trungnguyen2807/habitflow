const dayKey = value => new Date(value).toISOString().slice(0, 10)

export function calculateStreak(checkinDates, now = new Date()) {
  if (!checkinDates.length) return { current: 0, best: 0 }
  const unique = [...new Set(checkinDates.map(dayKey))].sort()
  let best = 1, run = 1
  for (let i = 1; i < unique.length; i++) {
    const previous = new Date(`${unique[i - 1]}T00:00:00Z`)
    const current = new Date(`${unique[i]}T00:00:00Z`)
    run = (current - previous) / 86400000 === 1 ? run + 1 : 1
    best = Math.max(best, run)
  }
  const today = dayKey(now)
  const yesterday = dayKey(new Date(new Date(`${today}T00:00:00Z`).getTime() - 86400000))
  if (!unique.includes(today) && !unique.includes(yesterday)) return { current: 0, best }
  let current = 1
  for (let i = unique.length - 1; i > 0; i--) {
    if ((new Date(`${unique[i]}T00:00:00Z`) - new Date(`${unique[i-1]}T00:00:00Z`)) / 86400000 !== 1) break
    current++
  }
  return { current, best }
}
