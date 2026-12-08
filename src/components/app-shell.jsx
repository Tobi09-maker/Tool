import {
  Boxes,
  FolderTree,
  History,
  LayoutDashboard,
  PlusCircle,
  ShieldCheck,
  Moon,
  Settings,
  Sun,
  Users,
  Wrench,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { cn, getInitials } from '@/lib/utils.js'

const navItems = [
  { to: '/', labelKey: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin', labelKey: 'admin.title', icon: ShieldCheck },
  { to: '/register/user', labelKey: 'nav.register', icon: PlusCircle },
  { to: '/all-tools', labelKey: 'nav.allTools', icon: Boxes },
  { to: '/categories', labelKey: 'nav.categories', icon: FolderTree },
  { to: '/users', labelKey: 'nav.users', icon: Users },
  { to: '/history', labelKey: 'nav.history', icon: History },
  { to: '/settings', labelKey: 'nav.settings', icon: Settings },
]

function NavLinks({ layout }) {
  const { t } = useApp()

  return (
    <>
      {navItems.map(({ to, labelKey, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              'flex shrink-0 items-center gap-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              layout === 'sidebar' ? 'rounded-md px-2.5 py-2' : 'rounded-full border border-border px-3 py-1.5',
              isActive
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )
          }
        >
          <Icon className="size-4" aria-hidden="true" />
          {t(labelKey)}
        </NavLink>
      ))}
    </>
  )
}

function BrandMark() {
  return (
    <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
      <Wrench className="size-4" aria-hidden="true" />
    </span>
  )
}

function HeaderControls() {
  const { t, language, setLanguage, isDark, setTheme } = useApp()
  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark')

  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={toggleTheme}
        title={t('header.switchTheme')}
        aria-label={t('header.switchTheme')}
        className="grid size-10 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
      </button>
      <label className="sr-only" htmlFor="header-language">{t('settings.language')}</label>
      <select
        id="header-language"
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        aria-label={t('settings.language')}
        className="h-10 min-w-[4.8rem] cursor-pointer rounded-lg border border-border bg-card px-2 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <option value="en">🇬🇧 EN</option>
        <option value="mn">🇲🇳 MN</option>
      </select>
    </div>
  )
}

export function AppShell() {
  const { t } = useApp()
  const { store } = useToolbox()

  if (!store) {
    return (
      <div role="status" className="grid min-h-dvh place-items-center text-sm text-muted-foreground">
        {t('common.loading')}
      </div>
    )
  }

  const currentUser = store.users.find((user) => user.id === store.currentUserId)

  return (
    <div className="min-h-dvh bg-background text-foreground md:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:shadow-md"
      >
        {t('common.skip')}
      </a>

      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-border bg-card md:flex">
        <div className="flex h-16 items-center gap-2.5 px-5">
          <BrandMark />
          <span className="text-base font-semibold tracking-tight">Toolbox</span>
        </div>
        <nav aria-label={t('nav.label')} className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-2">
          <NavLinks layout="sidebar" />
        </nav>
        <div className="m-3 flex items-center gap-3 rounded-lg px-2.5 py-2">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold"
          >
            {getInitials(currentUser?.name)}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium">{currentUser?.name}</span>
            <span className="block truncate text-xs text-muted-foreground">{currentUser?.department}</span>
          </span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
          <div className="flex h-14 items-center justify-between gap-3 px-4 md:h-16 md:px-8">
            <div className="flex min-w-0 items-center gap-2.5 md:hidden">
              <BrandMark />
              <span className="text-base font-semibold tracking-tight">Toolbox</span>
            </div>
            <div className="hidden md:block" aria-hidden="true" />
            <HeaderControls />
          </div>
          <nav aria-label={t('nav.label')} className="flex gap-2 overflow-x-auto px-4 pb-3 md:hidden">
            <NavLinks layout="chips" />
          </nav>
        </header>

        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 outline-none md:px-8 md:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
