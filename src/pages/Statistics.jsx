import { useEffect, useState } from 'react'
import { Icon } from '../components/Icons'
import { categories } from '../data'
import { api } from '../api'

export default function Statistics({ habits }) {
  const [statistics, setStatistics] = useState({ completed_today: 0, checkins_month: 0, dueToday: 0, completionToday: 0, daily: [], perHabit: [] })

  useEffect(() => {
    api.statistics().then(setStatistics).catch(() => {})
  }, [habits])

  const best = Math.max(0, ...habits.map(h => h.streak || 0))
  const totalWeeklyCompleted = statistics.daily.reduce((sum, day) => sum + day.completed, 0)
  const totalWeeklyDue = statistics.daily.reduce((sum, day) => sum + day.due, 0)
  const weeklyRate = totalWeeklyDue ? Math.round(totalWeeklyCompleted / totalWeeklyDue * 100) : 0
  const weeklyData = statistics.daily.map((item) => ({
    day: new Date(item.day).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'Australia/Brisbane' }),
    value: item.due ? Math.round(item.completed / item.due * 100) : 0,
  }))
  const performanceById = new Map(statistics.perHabit.map(item => [Number(item.id), item.completion_rate]))
  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
      <div className="mb-8"><p className="eyebrow mb-2">Your journey at a glance</p><h1 className="font-display text-4xl font-bold">Statistics</h1><p className="mt-2 text-sm text-ink/45">Progress doesn't require perfection—only consistency.</p></div>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[['target','This week',`${weeklyRate}%`,`${totalWeeklyCompleted} of ${totalWeeklyDue} scheduled check-ins`,'text-sage-600 bg-sage-50'],['flame','Best streak',`${best} days`,best ? 'Keep the momentum going' : 'Complete a habit to begin','text-coral bg-[#fff2ed]'],['check','Check-ins this month',`${statistics.checkins_month} total`,`${statistics.completed_today} today`,'text-[#8b68a5] bg-[#f6effa]']].map(([icon,label,value,sub,color]) => <div key={label} className="card p-6"><span className={`grid size-10 place-items-center rounded-xl ${color}`}><Icon name={icon}/></span><p className="mt-5 text-xs font-extrabold uppercase tracking-wider text-ink/35">{label}</p><p className="mt-1 font-display text-3xl font-bold">{value}</p><p className="mt-1 text-xs font-semibold text-ink/35">{sub}</p></div>)}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
        <section className="card p-5 sm:p-8"><div className="flex flex-col items-start justify-between gap-3 sm:flex-row"><div><p className="eyebrow">Last 7 days</p><h2 className="mt-1 font-display text-2xl font-bold">Completion rate</h2></div><span className="shrink-0 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs font-bold">This week</span></div><div className="mt-9 flex h-64 items-end justify-between gap-1 border-b border-black/[.06] sm:gap-3 sm:px-2">{weeklyData.map(({day,value}, i) => <div key={`${day}-${i}`} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-3"><div className="group relative flex flex-1 items-end"><div className="w-full rounded-t-lg bg-sage-100 transition hover:bg-sage-300 sm:rounded-t-xl" style={{height:`${Math.max(value, 2)}%`}}><span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 text-[10px] font-bold group-hover:block">{value}%</span></div></div><span className={`truncate pb-3 text-center text-[9px] font-bold sm:text-xs ${i === weeklyData.length - 1 ? 'text-sage-600' : 'text-ink/35'}`}>{day}</span></div>)}</div></section>
        <section className="card p-6 sm:p-8"><p className="eyebrow">By habit</p><h2 className="mt-1 font-display text-2xl font-bold">Monthly performance</h2>{habits.length ? <div className="mt-7 space-y-6">{habits.map((habit) => { const c=categories[habit.category]||categories.productivity; const value=performanceById.get(habit.id) || 0; return <div key={habit.id}><div className="mb-2 flex items-center justify-between"><span className="flex items-center gap-2 text-xs font-extrabold"><i className="grid size-7 place-items-center rounded-lg not-italic" style={{background:c.tint,color:c.color}}>{c.icon}</i>{habit.name}</span><span className="text-xs font-bold text-ink/40">{value}%</span></div><div className="h-1.5 rounded-full bg-black/[.05]"><div className="h-full rounded-full" style={{width:`${value}%`,background:c.color}}/></div></div>})}</div> : <div className="grid min-h-64 place-items-center text-center"><div><p className="text-3xl">📊</p><p className="mt-3 text-sm font-bold">No statistics yet</p><p className="mt-1 text-xs text-ink/40">Create a habit and start checking in.</p></div></div>}</section>
      </div>
    </div>
  )
}
