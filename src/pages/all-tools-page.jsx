import { Boxes, Search } from 'lucide-react'
import { useState } from 'react'
import { EmptyState } from '@/components/empty-state.jsx'
import { inputClassName, selectClassName } from '@/components/form-field.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { ToolList } from '@/components/tool-list.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { categoryLabel } from '@/lib/i18n.js'
import { cn } from '@/lib/utils.js'

const SEARCHABLE_FIELDS = ['name', 'code', 'brand', 'model', 'serialNumber']

export function AllToolsPage() {
  const { t } = useApp()
  const { store } = useToolbox()
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState('')

  const needle = query.trim().toLowerCase()
  const tools = store.tools.filter((tool) => {
    if (categoryId && tool.categoryId !== categoryId) return false
    if (!needle) return true
    return SEARCHABLE_FIELDS.some((field) => (tool[field] ?? '').toLowerCase().includes(needle))
  })

  return (
    <>
      <PageHeader title={t('allTools.title')} description={t('allTools.description')} />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="tool-search" className="sr-only">
            {t('allTools.search')}
          </label>
          <input
            id="tool-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('allTools.search')}
            className={cn(inputClassName, 'pl-9')}
          />
        </div>
        <label htmlFor="category-filter" className="sr-only">
          {t('form.category')}
        </label>
        <select
          id="category-filter"
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
          className={cn(selectClassName, 'sm:w-56')}
        >
          <option value="">{t('allTools.allCategories')}</option>
          {store.categories.map((category) => (
            <option key={category.id} value={category.id}>
              {categoryLabel(category, t)}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-3 text-sm text-muted-foreground tabular-nums">{t('allTools.count', { count: tools.length })}</p>

      {tools.length === 0 ? (
        <EmptyState icon={Boxes} title={t('allTools.emptyTitle')} description={t('allTools.emptyDescription')} />
      ) : (
        <ToolList tools={tools} categories={store.categories} />
      )}
    </>
  )
}
