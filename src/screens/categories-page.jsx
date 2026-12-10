import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { categoryLabel } from '@/helpers/translations.js'

export function CategoriesPage() {
  const { t } = useApp()
  const { store } = useToolData()

  return (
    <>
      <ScreenHeading title={t('categories.title')} description={t('categories.description')} />

      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {store.categories.map((category) => <li key={category.id}>
          <Link to={`/all-tools?category=${encodeURIComponent(category.id)}&source=categories`} className="group flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-muted/60 focus-visible:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50">
            <span className="text-sm font-medium transition-colors group-hover:text-primary">{categoryLabel(category, t)}</span>
            <span className="flex items-center gap-3 text-xs text-muted-foreground">
              {t('categories.count', { count: store.tools.filter((tool) => tool.categoryId === category.id).length })}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </li>)}
      </ul>
    </>
  )
}
