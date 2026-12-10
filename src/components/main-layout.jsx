import { ChevronDown, LogOut, UserRound } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { CalibrationReminders } from '@/components/calibration-reminders.jsx'
import { BrandMark, HeaderControls } from '@/components/layout-header-controls.jsx'
import { NavLinks } from '@/components/layout-nav-links.jsx'
import { getInitials } from '@/helpers/common-helpers.js'

export function MainLayout() {
  const { t } = useApp()
  const { store } = useToolData()

  if (!store) return <div role="status" className="grid min-h-dvh place-items-center text-sm text-muted-foreground">{t('common.loading')}</div>

  const currentUser = store.users.find((user) => user.id === store.currentUserId)
    ?? store.users.find((user) => user.role === 'admin')
    ?? store.users[0]

  return (
    <div className="app-frame min-h-screen min-h-dvh bg-background text-foreground lg:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:shadow-md">
        {t('common.skip')}
      </a>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-white/10 bg-slate-950 text-white lg:flex">
        <Link to="/" aria-label="Toolbox dashboard" className="flex h-[4.5rem] items-center gap-3 px-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <BrandMark /><span className="text-base font-semibold tracking-tight">Toolbox</span>
        </Link>
        <nav aria-label={t('nav.label')} className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-5">
          <NavLinks layout="sidebar" isAdmin={currentUser?.role === 'admin'} />
        </nav>
        <details className="account-menu group relative m-3">
          <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-3 outline-none transition-all duration-200 hover:border-white/20 hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-slate-700 to-slate-600 text-xs font-semibold text-white ring-1 ring-white/15">
              {currentUser.avatar ? <img src={currentUser.avatar} alt="" className="size-full object-cover" /> : getInitials(currentUser.name)}
            </span>
            <span className="min-w-0 text-left">
              <span className="block truncate text-sm font-medium text-white">{currentUser.name}</span>
              <span className="block truncate text-xs text-slate-400">{currentUser.department}</span>
            </span>
            <ChevronDown className="ml-auto size-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="account-menu-panel absolute right-0 bottom-full left-0 z-30 mb-2 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/95 p-1.5 text-slate-100 shadow-[0_18px_45px_-16px_rgba(0,0,0,0.8)] ring-1 ring-white/5 backdrop-blur-xl">
            <NavLink to="/profile" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-slate-200 transition-colors hover:bg-white/10 hover:text-white">
              <UserRound className="size-4 text-slate-400" aria-hidden="true" />{t('nav.profile')}
            </NavLink>
            <div className="my-1 border-t border-white/10" />
            <span className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-400">
              <LogOut className="size-4" aria-hidden="true" />{t('auth.logout')}
            </span>
          </div>
        </details>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-border/80 bg-background/85 shadow-sm shadow-slate-950/[0.02] backdrop-blur-xl">
          <div className="flex h-14 items-center justify-between gap-3 px-4 md:h-[4.5rem] md:px-8">
            <Link to="/" aria-label="Toolbox dashboard" className="flex min-w-0 items-center gap-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden">
              <BrandMark /><span className="text-base font-semibold tracking-tight">Toolbox</span>
            </Link>
            <div className="hidden lg:block" aria-hidden="true" />
            <details className="mobile-account-menu group relative order-3 lg:hidden">
              <summary aria-label={t('nav.profile')} className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-full border border-border bg-card px-1.5 shadow-sm outline-none transition hover:border-primary/40 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden sm:px-2">
                <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-slate-700 to-slate-600 text-xs font-semibold text-white">
                  {currentUser.avatar ? <img src={currentUser.avatar} alt="" className="size-full object-cover" /> : getInitials(currentUser.name)}
                </span>
                <span className="hidden max-w-28 truncate text-xs font-medium sm:block">{currentUser.name}</span>
                <ChevronDown className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="mobile-account-panel absolute top-full right-0 z-40 mt-2 w-[min(18rem,calc(100vw-2rem))] rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg shadow-slate-950/15">
                <div className="border-b border-border px-3 py-2">
                  <p className="truncate text-sm font-medium">{currentUser.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{currentUser.department}</p>
                </div>
                <Link to="/profile" className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                  <UserRound className="size-4" aria-hidden="true" />{t('nav.profile')}
                </Link>
                <div className="my-1 border-t border-border" />
                <span className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-destructive">
                  <LogOut className="size-4" aria-hidden="true" />{t('auth.logout')}
                </span>
              </div>
            </details>
            <div className="order-2 ml-auto lg:ml-0"><HeaderControls /></div>
          </div>
          <nav aria-label={t('nav.label')} className="flex gap-2 overflow-x-auto px-4 pb-3 lg:hidden">
            <NavLinks layout="chips" isAdmin={currentUser?.role === 'admin'} />
          </nav>
        </header>
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 outline-none md:px-8 md:py-10 xl:px-12">
          {currentUser.role === 'admin' && <CalibrationReminders tools={store.tools} />}
          <Outlet />
        </main>
      </div>
    </div>
  )
}
