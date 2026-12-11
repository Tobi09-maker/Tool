import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/shared-controls/button.jsx'
import { Field, inputClassName } from '@/components/form-input.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { addCategory } from '@/helpers/admin-actions.js'
import { categoryLabel } from '@/helpers/translations.js'

export function CategoriesPage() {
  const { t } = useApp()
  const { store, commit } = useToolData()
  const [newCategoryName, setNewCategoryName] = useState('')
  const [categoryError, setCategoryError] = useState('')
  const currentUser = store.users.find((user) => user.id === store.currentUserId)

  async function handleAddCategory(event) {
    event.preventDefault()
    const name = newCategoryName.trim()
    if (!name) return
    if (store.categories.some((category) => categoryLabel(category, t).trim().toLowerCase() === name.toLowerCase())) {
      setCategoryError(t('categories.duplicate'))
      return
    }
    let added = false
    await commit((current) => {
      const next = addCategory(current, name)
      added = next.categories.length > current.categories.length
      return next
    })
    if (!added) {
      setCategoryError(t('categories.duplicate'))
      return
    }
    setNewCategoryName('')
    setCategoryError('')
  }

  return (
    <>
      <ScreenHeading title={t('categories.title')} description={t('categories.description')} />

      {currentUser?.role === 'admin' && <form onSubmit={handleAddCategory} className="mb-5 flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4">
        <Field id="new-category-name" label={t('categories.namePlaceholder')} className="min-w-56 flex-1">
          <input id="new-category-name" value={newCategoryName} onChange={(event) => { setNewCategoryName(event.target.value); setCategoryError('') }} className={inputClassName} />
        </Field>
        <Button type="submit" variant="outline" disabled={!newCategoryName.trim()}>{t('categories.add')}</Button>
        {categoryError && <p role="alert" className="w-full text-xs text-destructive">{categoryError}</p>}
      </form>}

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
