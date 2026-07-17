import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { categories } from '../data'
import { Icon } from '../components/Icons'

export default function CreateHabit({ onCreate }) {
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', category: 'health', time: '08:00', goalDays: [1,2,3,4,5,6,0] })
  const week = [{v:1,l:'Mon'},{v:2,l:'Tue'},{v:3,l:'Wed'},{v:4,l:'Thu'},{v:5,l:'Fri'},{v:6,l:'Sat'},{v:0,l:'Sun'}]
  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }))
  const toggleDay = value => update('goalDays', form.goalDays.includes(value) ? form.goalDays.filter(day => day !== value) : [...form.goalDays, value])
  const submit = async e => { e.preventDefault(); if (!form.name.trim()) return; setSaving(true); const created = await onCreate(form); navigate(`/habits/${created.id}`) }
  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 lg:py-12">
      <button onClick={() => navigate(-1)} className="mb-7 flex items-center gap-2 text-sm font-bold text-ink/45 hover:text-ink"><Icon name="back" size={18}/>Go back</button>
      <div className="mb-8"><p className="eyebrow mb-2">A fresh start</p><h1 className="font-display text-4xl font-bold">Create a habit</h1><p className="mt-2 text-sm text-ink/45">Start small, stay consistent, and let HabitFlow track your progress.</p></div>
      <form onSubmit={submit} className="card space-y-7 p-6 sm:p-9">
        <label className="block"><span className="mb-2 block text-sm font-extrabold">Habit name</span><input autoFocus required maxLength={80} className="field" placeholder="For example: Run for 20 minutes" value={form.name} onChange={e => update('name', e.target.value)}/></label>
        <label className="block"><span className="mb-2 block text-sm font-extrabold">Description <i className="font-medium text-ink/30">(optional)</i></span><textarea rows="3" className="field resize-none" placeholder="Why is this habit important to you?" value={form.description} onChange={e => update('description', e.target.value)}/></label>
        <fieldset><legend className="mb-3 text-sm font-extrabold">Category</legend><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{Object.entries(categories).map(([key, item]) => <button type="button" key={key} onClick={() => update('category', key)} className={`rounded-2xl border p-4 text-left transition ${form.category === key ? 'border-sage-500 ring-4 ring-sage-50' : 'border-black/[.07] hover:border-black/20'}`}><span className="mb-3 grid size-9 place-items-center rounded-xl text-lg" style={{color:item.color,background:item.tint}}>{item.icon}</span><span className="text-xs font-bold">{item.label}</span></button>)}</div></fieldset>
        <div className="grid gap-6 sm:grid-cols-2"><label><span className="mb-2 block text-sm font-extrabold">Reminder time</span><div className="relative"><Icon name="clock" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"/><input type="time" className="field pl-11" value={form.time} onChange={e => update('time', e.target.value)}/></div></label><div><span className="mb-2 block text-sm font-extrabold">Frequency</span><select className="field"><option>Every day</option><option>Selected days</option></select></div></div>
        <fieldset><legend className="mb-3 text-sm font-extrabold">Repeat on</legend><div className="flex flex-wrap gap-2">{week.map(day => <button type="button" key={day.v} onClick={() => toggleDay(day.v)} className={`grid size-11 place-items-center rounded-xl text-xs font-extrabold transition ${form.goalDays.includes(day.v) ? 'bg-ink text-white' : 'bg-canvas text-ink/40 hover:text-ink'}`}>{day.l}</button>)}</div></fieldset>
        <div className="flex justify-end gap-3 border-t border-black/[.06] pt-6"><button type="button" onClick={() => navigate(-1)} className="rounded-2xl px-5 py-3 text-sm font-bold text-ink/45">Cancel</button><button disabled={saving || !form.name.trim()} className="btn-primary disabled:cursor-not-allowed disabled:opacity-40">{saving ? 'Saving...' : 'Create habit'}<Icon name="arrow" size={17}/></button></div>
      </form>
    </div>
  )
}
