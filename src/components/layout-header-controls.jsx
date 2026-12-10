import { Check, ChevronDown, Languages, Moon, Sun, Wrench } from 'lucide-react'
import { useApp } from '@/app-state/app-state.jsx'
import { cn } from '@/helpers/common-helpers.js'

export function BrandMark() {
  return <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-950/20 ring-1 ring-white/15">
    <Wrench className="size-4" aria-hidden="true" />
  </span>
}

export function HeaderControls() {
  const { t, language, setLanguage, isDark, setTheme } = useApp()
  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark')

  return <div className="flex shrink-0 items-center gap-2">
    <button
      type="button"
      onClick={toggleTheme}
      title={t('header.switchTheme')}
      aria-label={t('header.switchTheme')}
      role="switch"
      aria-checked={isDark}
      className={cn('relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border border-transparent p-0.5 shadow-sm transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50', isDark ? 'bg-primary' : 'bg-input')}
    >
      <span className={cn('grid size-6 place-items-center rounded-full bg-background text-foreground shadow-md transition-transform duration-300 ease-out', isDark ? 'translate-x-5' : 'translate-x-0')}>
        <span key={isDark ? 'sun' : 'moon'} className="control-icon-enter">
          {isDark ? <Sun className="size-3.5" aria-hidden="true" /> : <Moon className="size-3.5" aria-hidden="true" />}
        </span>
      </span>
    </button>
    <details className="language-menu group relative">
      <summary aria-label={t('settings.language')} className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-md border border-input bg-background px-3 text-sm font-medium shadow-xs outline-none transition-all hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        <Languages className="size-4 text-muted-foreground" aria-hidden="true" />
        {language.toUpperCase()}
        <ChevronDown className="size-3.5 text-muted-foreground transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="language-menu-panel absolute right-0 z-40 mt-2 w-44 origin-top-right rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md shadow-slate-950/10">
        {['en', 'mn'].map((option) => <button
          key={option}
          type="button"
          aria-pressed={language === option}
          onClick={(event) => {
            setLanguage(option)
            event.currentTarget.closest('details').open = false
          }}
          className={cn('flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-left text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground', language === option && 'bg-accent/60')}
        >
          <span>{option === 'en' ? t('settings.english') : t('settings.mongolian')}</span>
          {language === option && <Check className="size-4 text-primary" aria-hidden="true" />}
        </button>)}
      </div>
    </details>
  </div>
}
