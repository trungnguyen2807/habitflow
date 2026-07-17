import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CalendarGrid from '../components/CalendarGrid'
import { Icon } from '../components/Icons'
import { categories } from '../data'

export default function HabitDetail({ habits, toggleHabit, updateHabit, deleteHabit }) {
  const { id } = useParams(); const navigate = useNavigate()
  const habit = habits.find(item => String(item.id) === id)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', category: 'productivity', time: '08:00' })

  useEffect(() => {
    if (habit) setForm({ name: habit.name, description: habit.description || '', category: habit.category, time: habit.time || '08:00' })
  }, [habit?.id, habit?.name, habit?.description, habit?.category, habit?.time])

  const save = async (event) => {
    event.preventDefault()
    if (!form.name.trim()) return
    setSaving(true)
    await updateHabit(habit.id, { ...form, name: form.name.trim(), description: form.description.trim() })
    setSaving(false)
    setEditing(false)
  }

  const remove = async () => {
    if (!window.confirm(`Delete “${habit.name}”? This will also remove its check-in history.`)) return
    setDeleting(true)
    await deleteHabit(habit.id)
    navigate('/', { replace: true })
  }

  if (!habit) return <div className="grid min-h-[70vh] place-items-center text-center"><div><p className="text-4xl">🌱</p><h1 className="mt-3 font-display text-2xl font-bold">Habit not found</h1><Link to="/" className="btn-primary mt-5">Back to dashboard</Link></div></div>
  const category = categories[habit.category] || categories.productivity
  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12">
      <div className="mb-8 flex items-center justify-between"><button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-bold text-ink/45 hover:text-ink"><Icon name="back" size={18}/>Go back</button><button onClick={() => setEditing((value) => !value)} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-ink/45 hover:bg-white"><Icon name="edit" size={17}/>{editing ? 'Cancel editing' : 'Edit'}</button></div>
      <section className="card noise relative mb-6 overflow-hidden p-7 sm:p-10">
        <div className="absolute right-0 top-0 size-56 translate-x-1/3 -translate-y-1/3 rounded-full opacity-40" style={{background:category.tint}}/>
        <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <div className="flex items-start gap-5"><span className="grid size-14 shrink-0 place-items-center rounded-2xl text-2xl" style={{color:category.color,background:category.tint}}>{category.icon}</span><div><span className="eyebrow" style={{color:category.color}}>{category.label}</span><h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">{habit.name}</h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/45">{habit.description || 'A good habit is built through small steps every day.'}</p><div className="mt-4 flex gap-4 text-xs font-bold text-ink/40"><span className="flex items-center gap-1.5"><Icon name="clock" size={15}/>{habit.time}</span><span className="flex items-center gap-1.5"><Icon name="calendar" size={15}/>Every day</span></div></div></div>
          <button onClick={() => toggleHabit(habit.id)} className={`flex shrink-0 items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-extrabold transition ${habit.completed ? 'bg-sage-100 text-sage-700' : 'bg-ink text-white hover:bg-sage-700'}`}><Icon name="check" size={20}/>{habit.completed ? 'Completed' : 'Check in today'}</button>
        </div>
      </section>
      {editing && <form onSubmit={save} className="card mb-6 p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between"><div><p className="eyebrow">Habit settings</p><h2 className="mt-1 font-display text-2xl font-bold">Edit habit</h2></div></div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="sm:col-span-2"><span className="mb-2 block text-sm font-extrabold">Habit name</span><input required maxLength={80} className="field" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })}/></label>
          <label className="sm:col-span-2"><span className="mb-2 block text-sm font-extrabold">Description</span><textarea rows="3" className="field resize-none" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })}/></label>
          <label><span className="mb-2 block text-sm font-extrabold">Category</span><select className="field" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{Object.entries(categories).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}</select></label>
          <label><span className="mb-2 block text-sm font-extrabold">Reminder time</span><input type="time" className="field" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })}/></label>
        </div>
        <div className="mt-7 flex flex-col-reverse justify-between gap-3 border-t border-black/[.06] pt-6 sm:flex-row">
          <button type="button" disabled={deleting} onClick={remove} className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-coral transition hover:bg-[#fff2ed] disabled:opacity-40"><Icon name="trash" size={18}/>{deleting ? 'Deleting...' : 'Delete habit'}</button>
          <div className="flex justify-end gap-3"><button type="button" onClick={() => setEditing(false)} className="rounded-2xl px-5 py-3 text-sm font-bold text-ink/45">Cancel</button><button disabled={saving || !form.name.trim()} className="btn-primary disabled:opacity-40">{saving ? 'Saving...' : 'Save changes'}</button></div>
        </div>
      </form>}
      <div className="grid gap-6 md:grid-cols-[.8fr_1.2fr]">
        <div className="space-y-6"><div className="card grid grid-cols-2 divide-x divide-black/[.06] p-6"><div><span className="text-coral"><Icon name="flame" size={25}/></span><p className="mt-3 font-display text-3xl font-bold">{habit.streak}</p><p className="text-xs font-bold text-ink/35">Current streak</p></div><div className="pl-6"><span className="text-sun"><Icon name="medal" size={25}/></span><p className="mt-3 font-display text-3xl font-bold">{habit.bestStreak}</p><p className="text-xs font-bold text-ink/35">Personal best</p></div></div><div className="card p-6"><p className="eyebrow">Monthly progress</p><p className="mt-2 font-display text-3xl font-bold">23/31 <span className="text-base text-ink/30">days</span></p><div className="mt-4 h-2 rounded-full bg-sage-100"><div className="h-full w-3/4 rounded-full bg-sage-500"/></div><p className="mt-2 text-xs font-semibold text-ink/35">74% completion rate</p></div></div>
        <div className="card p-6 sm:p-8"><CalendarGrid/></div>
      </div>
    </div>
  )
}
