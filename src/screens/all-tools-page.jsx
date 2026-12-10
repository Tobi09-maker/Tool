import { Boxes, Search } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BackButton } from '@/components/back-button.jsx'
import { EmptyMessage } from '@/components/empty-message.jsx'
import { inputClassName, selectClassName } from '@/components/form-input.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { ToolList } from '@/components/tool-list.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { categoryLabel } from '@/helpers/translations.js'
import { cn } from '@/helpers/common-helpers.js'

const SEARCHABLE_FIELDS = ['name', 'code', 'brand', 'model', 'serialNumber']

export function AllToolsPage() {
  const { t } = useApp()
  const { store } = useToolData()
  const [query, setQuery] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryId = searchParams.get('category') ?? ''
  const selectedCategory = store.categories.find((category) => category.id === categoryId)

  function handleCategoryChange(event) {
    const next = new URLSearchParams(searchParams)
    if (event.target.value) next.set('category', event.target.value)
    else next.delete('category')
    setSearchParams(next)
  }

  const needle = query.trim().toLowerCase()
  const tools = store.tools.filter((tool) => {
    if (categoryId && tool.categoryId !== categoryId) return false
    if (!needle) return true
    return SEARCHABLE_FIELDS.some((field) => (tool[field] ?? '').toLowerCase().includes(needle))
  })

  return (
    <>
      <ScreenHeading
        title={selectedCategory ? categoryLabel(selectedCategory, t) : t('allTools.title')}
        description={selectedCategory ? t('categories.toolsDescription') : t('allTools.description')}
        actions={searchParams.get('source') === 'categories' ? <BackButton to="/categories" /> : null}
      />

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
          onChange={handleCategoryChange}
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
        <EmptyMessage icon={Boxes} title={t('allTools.emptyTitle')} description={t('allTools.emptyDescription')} />
      ) : (
        <ToolList tools={tools} categories={store.categories} layout="grid" />
      )}
    </>
  )
}
