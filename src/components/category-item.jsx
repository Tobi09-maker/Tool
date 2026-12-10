import { useState } from 'react'
import { Button } from '@/components/shared-controls/button.jsx'
import { inputClassName } from '@/components/form-input.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { categoryLabel } from '@/helpers/translations.js'
import { cn } from '@/helpers/common-helpers.js'

export function CategoryItem({ category, toolCount, onRename, onDelete }) {
  const { t } = useApp()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const label = categoryLabel(category, t)
  const inUse = toolCount > 0

  function startRename() {
    setDraft(label)
    setEditing(true)
  }

  function handleRename(event) {
    event.preventDefault()
    const name = draft.trim()
    if (!name) return
    onRename(category.id, name)
    setEditing(false)
  }

  if (editing) {
    return (
      <li className="px-4 py-3">
        <form onSubmit={handleRename} className="flex flex-wrap items-center gap-2">
          <label htmlFor={`rename-${category.id}`} className="sr-only">
            {t('categories.rename')}
          </label>
          <input
            id={`rename-${category.id}`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className={cn(inputClassName, 'max-w-xs flex-1')}
            autoFocus
          />
          <Button type="submit" size="sm">
            {t('common.save')}
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={() => setEditing(false)}>
            {t('common.cancel')}
          </Button>
        </form>
      </li>
    )
  }

  return (
    <li className="flex flex-wrap items-center gap-3 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground tabular-nums">
          {t('categories.count', { count: toolCount })}
          {inUse && ` · ${t('categories.inUse')}`}
        </p>
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="outline" size="sm" onClick={startRename}>
          {t('categories.rename')}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="text-destructive"
          disabled={inUse}
          onClick={() => onDelete(category.id)}
        >
          {t('categories.delete')}
        </Button>
      </div>
    </li>
  )
}
