import { Boxes, FolderTree, History } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { StatisticsCard } from '@/components/statistics-card.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { categoryLabel, displayToolName } from '@/helpers/translations.js'

const WEEK_MS = 7 * 24 * 60 * 60 * 1000
const RECENT_LIMIT = 5

export function DashboardPage() {
  const { t, formatDate, language } = useApp()
  const { store } = useToolData()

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
      <ScreenHeading
        title={t('dashboard.title')}
        description={t('dashboard.description')}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatisticsCard label={t('dashboard.statTotal')} value={store.tools.length} icon={Boxes} to="/all-tools" />
        <StatisticsCard label={t('dashboard.statCategories')} value={store.categories.length} icon={FolderTree} to="/categories" />
        <StatisticsCard label={t('dashboard.statRecent')} value={registeredThisWeek} icon={History} to="/history" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section aria-labelledby="by-category-heading" className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm shadow-slate-950/[0.035] sm:p-6">
          <h2 id="by-category-heading" className="text-base font-semibold tracking-tight">
            {t('dashboard.byCategory')}
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {categoryCounts.map(({ category, count }) => (
              <li key={category.id} className="grid grid-cols-[minmax(0,9rem)_1fr_2.5rem] items-center gap-3 text-sm">
                <span className="truncate">{categoryLabel(category, t)}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                    style={{ width: `${(count / maxCategoryCount) * 100}%` }}
                  />
                </span>
                <span className="text-right text-muted-foreground tabular-nums">{count}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="recent-activity-heading" className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm shadow-slate-950/[0.035] sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="recent-activity-heading" className="text-base font-semibold tracking-tight">
              {t('dashboard.recent')}
            </h2>
            <Link to="/history" className="text-sm font-medium text-primary hover:underline">
              {t('dashboard.viewAll')}
            </Link>
          </div>
          {recentEntries.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">{t('dashboard.noRecent')}</p>
          ) : (
            <ul className="mt-4 divide-y divide-border/80">
              {recentEntries.map((entry) => (
                <li key={entry.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                  <span className="min-w-0 truncate">
                    <span className="font-medium">{displayToolName(entry, language)}</span>{' '}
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
