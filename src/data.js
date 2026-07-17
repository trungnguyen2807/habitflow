export const categories = {
  health: { label: 'Health', icon: '♥', color: '#e98268', tint: '#fff0eb' },
  mindfulness: { label: 'Mindfulness', icon: '✦', color: '#6c8fcb', tint: '#edf3ff' },
  learning: { label: 'Learning', icon: '↗', color: '#9a72bd', tint: '#f6edfc' },
  productivity: { label: 'Productivity', icon: '✓', color: '#4d9168', tint: '#edf6f0' },
}

export const seedHabits = [
  { id: 1, name: 'Drink 2 liters of water', description: 'Stay hydrated throughout the day.', category: 'health', time: '08:00', goalDays: [1,2,3,4,5,6,0], streak: 12, bestStreak: 18, completed: true },
  { id: 2, name: 'Meditate for 10 minutes', description: 'Start the morning with a quiet moment.', category: 'mindfulness', time: '07:00', goalDays: [1,2,3,4,5,6,0], streak: 7, bestStreak: 14, completed: true },
  { id: 3, name: 'Read 20 pages', description: 'Continue reading any book currently in progress.', category: 'learning', time: '21:00', goalDays: [1,2,3,4,5,6,0], streak: 5, bestStreak: 11, completed: false },
  { id: 4, name: 'Plan tomorrow', description: 'Choose the three most important tasks.', category: 'productivity', time: '22:00', goalDays: [1,2,3,4,5], streak: 3, bestStreak: 9, completed: false },
]

export const weeklyData = [
  { day: 'Mon', value: 75 }, { day: 'Tue', value: 100 }, { day: 'Wed', value: 50 },
  { day: 'Thu', value: 100 }, { day: 'Fri', value: 75 }, { day: 'Sat', value: 50 }, { day: 'Sun', value: 50 },
]
