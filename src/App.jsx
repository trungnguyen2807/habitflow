import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { api } from './api'
import Dashboard from './pages/Dashboard'
import CreateHabit from './pages/CreateHabit'
import HabitDetail from './pages/HabitDetail'
import Statistics from './pages/Statistics'
import Profile from './pages/Profile'

export default function App() {
  const [habits, setHabits] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState({ name: 'Nguyen Le', email: 'lmtn2707@gmail.com', photoUrl: '' })

  useEffect(() => {
    api.habits().then(setHabits).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const toggleHabit = async (id) => {
    const current = habits.find((habit) => habit.id === id)
    if (!current) return
    const next = !current.completed
    setHabits((list) => list.map((habit) => habit.id === id ? { ...habit, completed: next, streak: Math.max(0, habit.streak + (next ? 1 : -1)) } : habit))
    try { await api.toggleCheckin(id, next) } catch { /* demo mode keeps local state */ }
  }

  const createHabit = async (payload) => {
    let created
    try { created = await api.createHabit(payload) }
    catch { created = { ...payload, id: Date.now(), streak: 0, bestStreak: 0, completed: false } }
    setHabits((list) => [...list, created])
    return created
  }

  const updateHabit = async (id, payload) => {
    let updated
    try { updated = await api.updateHabit(id, payload) }
    catch { updated = payload }
    setHabits((list) => list.map((habit) => habit.id === id ? {
      ...habit,
      ...updated,
      completed: habit.completed,
      streak: habit.streak,
      bestStreak: habit.bestStreak,
    } : habit))
  }

  const deleteHabit = async (id) => {
    try { await api.deleteHabit(id) } catch { /* demo mode keeps local state */ }
    setHabits((list) => list.filter((habit) => habit.id !== id))
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard user={user} habits={habits} toggleHabit={toggleHabit} loading={loading} />} />
        <Route path="create" element={<CreateHabit onCreate={createHabit} />} />
        <Route path="habits/:id" element={<HabitDetail habits={habits} toggleHabit={toggleHabit} updateHabit={updateHabit} deleteHabit={deleteHabit} />} />
        <Route path="statistics" element={<Statistics habits={habits} />} />
        <Route path="profile" element={<Profile user={user} onSaveUser={setUser} />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
