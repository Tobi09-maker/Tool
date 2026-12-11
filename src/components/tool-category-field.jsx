import { useState } from 'react'
import { Button } from '@/components/shared-controls/button.jsx'
import { Field, inputClassName } from '@/components/form-input.jsx'
import { AppSelect } from '@/components/shared-controls/app-select.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { categoryLabel } from '@/helpers/translations.js'

export function ToolCategoryField({ categoryId, categories, setField, onAddCategory, error }) {
  const { t } = useApp()
  const [newCategoryName, setNewCategoryName] = useState('')
  const [categoryError, setCategoryError] = useState('')

  async function handleAddCategory() {
    const name = newCategoryName.trim()
    if (!name || !onAddCategory) return
    if (categories.some((category) => categoryLabel(category, t).trim().toLowerCase() === name.toLowerCase())) {
      setCategoryError(t('categories.duplicate'))
      return
    }
    const id = await onAddCategory(name)
    if (!id) {
      setCategoryError(t('categories.duplicate'))
      return
    }
    setField('categoryId', id)
    setNewCategoryName('')
    setCategoryError('')
  }

  return <div className={onAddCategory ? 'grid gap-4 md:col-span-2 md:grid-cols-[1fr_1fr_auto] md:items-end' : undefined}>
    <Field id="tool-categoryId" label={t('form.category')} error={error}>
      <AppSelect id="tool-categoryId" value={categoryId ?? ''} onValueChange={(value) => setField('categoryId', value)} options={categories.map((category) => ({ value: category.id, label: categoryLabel(category, t) }))} placeholder={t('form.select')} invalid={Boolean(error)} />
      {error && <p id="tool-categoryId-error" className="text-xs text-destructive">{error}</p>}
    </Field>
    {onAddCategory && <>
      <Field id="new-tool-category" label={t('categories.namePlaceholder')}>
        <input id="new-tool-category" value={newCategoryName} onChange={(event) => { setNewCategoryName(event.target.value); setCategoryError('') }} placeholder={t('categories.namePlaceholder')} className={inputClassName} />
      </Field>
      <Button type="button" variant="outline" disabled={!newCategoryName.trim()} onClick={handleAddCategory}>{t('categories.add')}</Button>
      {categoryError && <p role="alert" className="text-xs text-destructive md:col-span-3">{categoryError}</p>}
    </>}
  </div>
}
