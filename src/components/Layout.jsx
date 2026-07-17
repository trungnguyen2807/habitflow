import { NavLink, Outlet } from 'react-router-dom'
import { Icon } from './Icons'

const links = [
  { to: '/', icon: 'home', label: 'Today', end: true },
  { to: '/create', icon: 'plus', label: 'Create' },
  { to: '/statistics', icon: 'chart', label: 'Statistics' },
  { to: '/profile', icon: 'user', label: 'Profile' },
]

export default function Layout() {
  return (
    <div className="min-h-screen md:flex">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[232px] flex-col border-r border-black/[.06] bg-[#f1f2ea] px-5 py-7 md:flex">
        <NavLink to="/" className="mb-12 flex items-center gap-3 px-2">
          <span className="grid size-10 place-items-center rounded-2xl bg-ink text-white"><span className="text-xl">↗</span></span>
          <span className="font-display text-xl font-bold">HabitFlow</span>
        </NavLink>
        <nav className="space-y-2">
          {links.map(({ to, icon, label, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-bold transition ${isActive ? 'bg-white text-sage-700 shadow-sm' : 'text-ink/55 hover:bg-white/60 hover:text-ink'}`}><Icon name={icon} size={19}/>{label}</NavLink>)}
        </nav>
        <div className="mt-auto rounded-[24px] bg-ink p-5 text-white">
          <div className="mb-3 text-2xl">🌱</div>
          <p className="font-display text-lg leading-tight">Get 1% better every day</p>
          <p className="mt-2 text-xs leading-relaxed text-white/55">Small steps create meaningful change.</p>
        </div>
      </aside>
      <main className="min-w-0 flex-1 pb-24 md:ml-[232px] md:pb-0"><Outlet /></main>
      <nav className="fixed inset-x-2 bottom-2 z-40 flex items-center justify-around rounded-[22px] border border-white/60 bg-white/90 px-1 py-2 shadow-soft backdrop-blur-xl sm:inset-x-3 sm:bottom-3 sm:px-2 md:hidden">
        {links.map(({ to, icon, label, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[9px] font-bold sm:px-3 sm:text-[10px] ${isActive ? 'bg-sage-50 text-sage-700' : 'text-ink/45'}`}><Icon name={icon} size={19}/>{label}</NavLink>)}
      </nav>
    </div>
  )
}
