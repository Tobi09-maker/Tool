import { Boxes, FolderTree, History, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/page-header.jsx'
import { StatCard } from '@/components/stat-card.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { categoryLabel } from '@/lib/i18n.js'

const WEEK_MS = 7 * 24 * 60 * 60 * 1000
const RECENT_LIMIT = 5

export function DashboardPage() {
  const { t, formatDate } = useApp()
  const { store } = useToolbox()

  const weekAgo = Date.now() - WEEK_MS
  const registeredThisWeek = store.history.filter(
    (entry) => entry.action === 'created' && Date.parse(entry.at) >= weekAgo,
  ).length
  const categoryCounts = store.categories.map((category) => ({
    category,
    count: store.tools.filter((tool) => tool.categoryId === category.id).length,
  }))
  const maxCategoryCount = Math.max(1, ...categoryCounts.map((item) => item.count))
  const recentEntries = store.history.slice(0, RECENT_LIMIT)

  return (
    <>
      <PageHeader
        title={t('dashboard.title')}
        description={t('dashboard.description')}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label={t('dashboard.statTotal')} value={store.tools.length} icon={Boxes} />
        <StatCard label={t('dashboard.statCategories')} value={store.categories.length} icon={FolderTree} />
        <StatCard label={t('dashboard.statRecent')} value={registeredThisWeek} icon={History} />
      </div>

      <Link to="/admin" className="mt-8 flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm font-semibold">{t('admin.title')}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{t('admin.description')}</span>
        </span>
      </Link>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="by-category-heading" className="rounded-xl border border-border bg-card p-5">
          <h2 id="by-category-heading" className="text-sm font-semibold">
            {t('dashboard.byCategory')}
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {categoryCounts.map(({ category, count }) => (
              <li key={category.id} className="grid grid-cols-[minmax(0,9rem)_1fr_2.5rem] items-center gap-3 text-sm">
                <span className="truncate">{categoryLabel(category, t)}</span>
                <span className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <span
                    className="block h-full rounded-full bg-primary"
                    style={{ width: `${(count / maxCategoryCount) * 100}%` }}
                  />
                </span>
                <span className="text-right text-muted-foreground tabular-nums">{count}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="recent-activity-heading" className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-4">
            <h2 id="recent-activity-heading" className="text-sm font-semibold">
              {t('dashboard.recent')}
            </h2>
            <Link to="/history" className="text-sm font-medium text-primary hover:underline">
              {t('dashboard.viewAll')}
            </Link>
          </div>
          {recentEntries.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">{t('dashboard.noRecent')}</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {recentEntries.map((entry) => (
                <li key={entry.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                  <span className="min-w-0 truncate">
                    <span className="font-medium">{entry.toolName}</span>{' '}
                    <span className="text-muted-foreground tabular-nums">{entry.toolCode}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {t(`history.${entry.action}`)} · {formatDate(entry.at)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
