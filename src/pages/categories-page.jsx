import { Plus } from 'lucide-react'
import { useState } from 'react'
import { CategoryRow } from '@/components/category-row.jsx'
import { inputClassName } from '@/components/form-field.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { Button } from '@/components/ui/button.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { addCategory, deleteCategory, renameCategory } from '@/lib/toolbox.js'
import { cn } from '@/lib/utils.js'

export function CategoriesPage() {
  const { t } = useApp()
  const { store, commit } = useToolbox()
  const [newName, setNewName] = useState('')

  async function handleAdd(event) {
    event.preventDefault()
    const name = newName.trim()
    if (!name) return
    await commit((current) => addCategory(current, name))
    setNewName('')
  }

  return (
    <>
      <PageHeader title={t('categories.title')} description={t('categories.description')} />

      <form onSubmit={handleAdd} className="mb-6 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="new-category" className="sr-only">
          {t('categories.namePlaceholder')}
        </label>
        <input
          id="new-category"
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          placeholder={t('categories.namePlaceholder')}
          className={cn(inputClassName, 'sm:max-w-xs')}
        />
        <Button type="submit" disabled={!newName.trim()}>
          <Plus aria-hidden="true" />
          {t('categories.add')}
        </Button>
      </form>

      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {store.categories.map((category) => (
          <CategoryRow
            key={category.id}
            category={category}
            toolCount={store.tools.filter((tool) => tool.categoryId === category.id).length}
            onRename={(id, name) => commit((current) => renameCategory(current, id, name))}
            onDelete={(id) => commit((current) => deleteCategory(current, id))}
          />
        ))}
      </ul>
    </>
  )
}
