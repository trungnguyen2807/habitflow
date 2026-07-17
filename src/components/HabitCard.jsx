import { Link } from 'react-router-dom'
import { categories } from '../data'
import { Icon } from './Icons'

export default function HabitCard({ habit, onToggle }) {
  const category = categories[habit.category] || categories.productivity
  return (
    <article className="group flex items-center gap-4 rounded-[22px] border border-black/[.06] bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/[.04]">
      <button aria-label={habit.completed ? `Mark ${habit.name} incomplete` : `Complete ${habit.name}`} onClick={() => onToggle(habit.id)} className={`grid size-12 shrink-0 place-items-center rounded-2xl border-2 transition ${habit.completed ? 'check-pop border-sage-500 bg-sage-500 text-white' : 'border-black/10 bg-white text-transparent hover:border-sage-300'}`}><Icon name="check" size={22}/></button>
      <Link to={`/habits/${habit.id}`} className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <h3 className={`truncate text-[15px] font-extrabold ${habit.completed ? 'text-ink/45 line-through' : ''}`}>{habit.name}</h3>
          <span className="rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: category.tint, color: category.color }}>{category.label}</span>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold text-ink/40">
          <span>{habit.time}</span><span className="flex items-center gap-1 text-coral"><Icon name="flame" size={14}/>{habit.streak} days</span>
        </div>
      </Link>
      <Link to={`/habits/${habit.id}`} aria-label="View details" className="text-black/20 transition group-hover:translate-x-0.5 group-hover:text-black/50"><Icon name="arrow"/></Link>
    </article>
  )
}
