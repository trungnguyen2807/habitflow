import { Link } from 'react-router-dom'
import HabitCard from '../components/HabitCard'
import CalendarGrid from '../components/CalendarGrid'
import { Icon } from '../components/Icons'

export default function Dashboard({ user, habits, toggleHabit, loading }) {
  const done = habits.filter(habit => habit.completed).length
  const progress = habits.length ? Math.round(done / habits.length * 100) : 0
  const topStreak = Math.max(0, ...habits.map(habit => habit.streak || 0))
  const displayName = user?.name?.split(' ')[0] || 'there'
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-7 sm:px-8 lg:px-12 lg:py-10">
      <header className="mb-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0"><p className="eyebrow mb-2">Friday · July 17</p><h1 className="font-display text-3xl font-bold sm:text-4xl">Good morning, {displayName}! <span className="inline-block origin-bottom hover:rotate-12">👋</span></h1></div>
        <Link to="/create" className="btn-primary shrink-0"><Icon name="plus" size={18}/><span>Create habit</span></Link>
      </header>

      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="card relative overflow-hidden p-6 sm:col-span-2">
          <div className="absolute -right-10 -top-10 size-40 rounded-full bg-sage-100/70"/>
          <div className="relative flex items-end justify-between gap-4">
            <div><p className="eyebrow">Today's progress</p><p className="mt-3 font-display text-4xl font-bold">{done}<span className="text-2xl text-ink/30">/{habits.length}</span></p><p className="mt-1 text-sm font-semibold text-ink/45">You're doing great!</p></div>
            <div className="grid size-20 place-items-center rounded-full" style={{ background: `conic-gradient(#4d9168 ${progress}%, #e6eee8 0)` }}><div className="grid size-14 place-items-center rounded-full bg-white text-sm font-extrabold">{progress}%</div></div>
          </div>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-sage-100"><div className="h-full rounded-full bg-sage-500 transition-all duration-500" style={{ width: `${progress}%` }}/></div>
        </div>
        <div className="card flex items-center gap-5 bg-[#fff8ed] p-6">
          <span className="grid size-14 place-items-center rounded-2xl bg-coral/15 text-coral"><Icon name="flame" size={30}/></span>
          <div><p className="eyebrow !text-coral">Longest streak</p><p className="mt-1 font-display text-3xl font-bold">{topStreak} days</p><p className="text-xs font-semibold text-ink/40">An amazing record!</p></div>
        </div>
      </section>

      <div className="grid gap-7 xl:grid-cols-[minmax(0,1.55fr)_360px]">
        <section>
          <div className="mb-4 flex items-end justify-between"><div><p className="eyebrow mb-1">Your list</p><h2 className="font-display text-2xl font-bold">Today's habits</h2></div><span className="text-xs font-bold text-ink/35">{done} completed</span></div>
          <div className="space-y-3">
            {loading ? Array.from({ length: 4 }, (_, i) => <div key={i} className="h-24 animate-pulse rounded-[22px] bg-white/70"/>) : habits.map(habit => <HabitCard key={habit.id} habit={habit} onToggle={toggleHabit}/>)}
          </div>
          {!habits.length && <div className="card p-10 text-center"><div className="text-4xl">🌿</div><h3 className="mt-3 font-display text-xl font-bold">Start your first habit</h3><p className="mx-auto mt-2 max-w-sm text-sm text-ink/45">Choose one small action you'd like to keep doing every day.</p><Link to="/create" className="btn-primary mt-5">Create now</Link></div>}
        </section>
        <aside className="card h-fit p-6"><CalendarGrid compact/></aside>
      </div>
    </div>
  )
}
