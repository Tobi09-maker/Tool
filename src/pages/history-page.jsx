import { History } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ConfirmButton } from '@/components/confirm-button.jsx'
import { EmptyState } from '@/components/empty-state.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { clearHistory } from '@/lib/toolbox.js'
import { cn } from '@/lib/utils.js'

const FILTERS = ['all', 'created', 'updated']

const ACTION_STYLES = {
  created: 'bg-primary/10 text-primary',
  updated: 'bg-muted text-foreground',
}

export function HistoryPage() {
  const { t, formatDate } = useApp()
  const { store, commit } = useToolbox()
  const [filter, setFilter] = useState('all')

  const entries = store.history.filter((entry) => entry.action !== 'deleted' && (filter === 'all' || entry.action === filter))
  const activeToolCodes = new Set(store.tools.map((tool) => tool.code))
  const nameOf = (userId) => store.users.find((user) => user.id === userId)?.name ?? ''

  return (
    <>
      <PageHeader
        title={t('history.title')}
        description={t('history.description')}
        actions={
          store.history.length > 0 ? (
            <ConfirmButton
              label={t('history.clear')}
              confirmLabel={t('history.clear')}
              hint={t('history.clearConfirm')}
              onConfirm={() => commit(clearHistory)}
            />
          ) : null
        }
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
        <EmptyState icon={History} title={t('history.emptyTitle')} description={t('history.emptyDescription')} />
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
                      {entry.toolName}
                    </Link>
                  ) : (
                    <span className="font-medium">
                      {entry.toolName}{' '}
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
