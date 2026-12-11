import { Boxes, History, LayoutDashboard, PlusCircle, ShieldCheck, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useApp } from '@/app-state/app-state.jsx'
import { cn } from '@/helpers/common-helpers.js'

const navItems = [
  { to: '/', labelKey: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin', labelKey: 'admin.title', icon: ShieldCheck },
  { to: '/register/user', labelKey: 'nav.register', icon: PlusCircle },
  { to: '/all-tools', labelKey: 'nav.allTools', icon: Boxes },
  { to: '/users', labelKey: 'nav.users', icon: Users },
  { to: '/history', labelKey: 'nav.history', icon: History },
]

export function NavLinks({ layout, isAdmin, collapsed = false }) {
  const { t } = useApp()
  return <>{navItems.filter(({ to }) => to !== '/admin' || isAdmin).map(({ to, labelKey, icon: Icon, end }) => (
    <NavLink key={to} to={to} end={end} className={({ isActive }) => cn(
      'flex shrink-0 items-center gap-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
      layout === 'sidebar' ? (collapsed ? 'size-12 self-center justify-center rounded-full border border-border p-0 dark:border-white/15' : 'min-h-12 rounded-xl px-3 py-2.5') : 'min-h-11 rounded-full border px-3 py-2',
      layout === 'sidebar'
        ? isActive ? 'bg-primary/10 text-primary shadow-sm ring-1 ring-inset ring-primary/15 dark:bg-white/12 dark:text-white dark:ring-white/10' : 'text-muted-foreground hover:bg-muted hover:text-foreground dark:text-slate-300 dark:hover:bg-white/7 dark:hover:text-white'
        : isActive ? 'border-primary bg-primary text-primary-foreground shadow-sm' : 'border-border bg-card/80 text-muted-foreground hover:bg-muted hover:text-foreground',
    )} title={layout === 'sidebar' && collapsed ? t(labelKey) : undefined} aria-label={layout === 'sidebar' && collapsed ? t(labelKey) : undefined}>
      <Icon className="size-4 shrink-0" aria-hidden="true" />{!(layout === 'sidebar' && collapsed) && t(labelKey)}
    </NavLink>
  ))}</>
}
