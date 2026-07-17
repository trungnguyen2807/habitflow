const request = async (path, options) => {
  const response = await fetch(`/api${path}`, { headers: { 'Content-Type': 'application/json' }, ...options })
  if (!response.ok) throw new Error((await response.json()).message || 'Something went wrong')
  if (response.status === 204) return null
  return response.json()
}

export const api = {
  habits: () => request('/habits'),
  createHabit: (habit) => request('/habits', { method: 'POST', body: JSON.stringify(habit) }),
  updateHabit: (id, habit) => request(`/habits/${id}`, { method: 'PATCH', body: JSON.stringify(habit) }),
  deleteHabit: (id) => request(`/habits/${id}`, { method: 'DELETE' }),
  habit: (id) => request(`/habits/${id}`),
  toggleCheckin: (id, completed) => request(`/habits/${id}/checkins`, { method: completed ? 'POST' : 'DELETE' }),
  statistics: () => request('/statistics'),
}
