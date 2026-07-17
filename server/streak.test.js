import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateStreak } from './streak.js'

test('calculates consecutive current and best streaks', () => {
  const result = calculateStreak(['2026-07-10','2026-07-11','2026-07-14','2026-07-15','2026-07-16','2026-07-17'], new Date('2026-07-17T12:00:00Z'))
  assert.deepEqual(result, { current: 4, best: 4 })
})

test('current streak expires after a missed day', () => {
  assert.deepEqual(calculateStreak(['2026-07-10','2026-07-11'], new Date('2026-07-17T12:00:00Z')), { current: 0, best: 2 })
})
