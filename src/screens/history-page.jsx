import { History } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyMessage } from '@/components/empty-message.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { displayToolName } from '@/helpers/translations.js'
import { useToolData } from '@/hooks/use-tool-data.js'
import { cn } from '@/helpers/common-helpers.js'

const FILTERS = ['all', 'created', 'updated', 'verified']

const ACTION_STYLES = {
  created: 'bg-primary/10 text-primary',
  updated: 'bg-muted text-foreground',
  verified: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
}

export function HistoryPage() {
  const { t, formatDate, language } = useApp()
  const { store } = useToolData()
  const [filter, setFilter] = useState('all')

  const entries = store.history.filter((entry) => entry.action !== 'deleted' && (filter === 'all' || entry.action === filter))
  const activeToolCodes = new Set(store.tools.map((tool) => tool.code))
  const nameOf = (userId) => store.users.find((user) => user.id === userId)?.name ?? ''

  return (
    <>
      <ScreenHeading
        title={t('history.title')}
        description={t('history.description')}
      />

      <div role="group" aria-label={t('history.title')} className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={cn(
              'h-8 cursor-pointer rounded-full border px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              filter === item
                ? 'border-foreground bg-foreground text-background'
                : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            {t(`history.${item}`)}
          </button>
        ))}
      </div>

      {entries.length === 0 ? (
        <EmptyMessage icon={History} title={t('history.emptyTitle')} description={t('history.emptyDescription')} />
      ) : (
        <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0">
                <p className="text-sm">
                  {activeToolCodes.has(entry.toolCode) ? (
                    <Link to={`/tools/${entry.toolCode}`} className="font-medium hover:underline">
                      {displayToolName(entry, language)}
                    </Link>
                  ) : (
                    <span className="font-medium">
                      {displayToolName(entry, language)}{' '}
                      <span className="font-normal text-muted-foreground">({t('history.removedTool')})</span>
                    </span>
                  )}{' '}
                  <span className="text-muted-foreground tabular-nums">{entry.toolCode}</span>
                </p>
                <p className="text-xs text-muted-foreground">{t('history.by', { name: nameOf(entry.actorId) })}</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className={cn('rounded-full px-2 py-0.5 font-medium', ACTION_STYLES[entry.action])}>
                  {t(`history.${entry.action}`)}
                </span>
                <time dateTime={entry.at}>{formatDate(entry.at)}</time>
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}
