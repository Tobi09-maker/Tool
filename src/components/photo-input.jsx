import { Camera, X } from 'lucide-react'
import { useId, useState } from 'react'
import { Button, buttonVariants } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { cn } from '@/helpers/common-helpers.js'

import { compressImage } from '@/helpers/image-compression.js'

export function PhotoInput({ value, onChange }) {
  const { t } = useApp()
  const inputId = useId()
  const [error, setError] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  async function handleFile(file) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError(t('photo.invalid'))
      return
    }
    try {
      onChange(await compressImage(file))
      setError('')
    } catch {
      setError(t('photo.failed'))
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    void handleFile(file)
  }

  function handleDragOver(event) {
    event.preventDefault()
    if (event.dataTransfer.types.includes('Files')) setIsDragging(true)
  }

  function handleDrop(event) {
    event.preventDefault()
    setIsDragging(false)
    void handleFile(event.dataTransfer.files?.[0])
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false)
      }}
      onDrop={handleDrop}
      className={cn(
        'flex flex-col gap-3 rounded-2xl border border-dashed p-4 transition-colors sm:p-5',
        isDragging ? 'border-primary bg-primary/5 ring-2 ring-primary/15' : 'border-border/80 bg-background/50',
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {value ? (
          <img
            src={value}
            alt={t('photo.preview')}
            className="size-28 shrink-0 rounded-lg border border-border object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-28 shrink-0 place-items-center rounded-lg border border-dashed border-border bg-muted text-muted-foreground"
          >
            <Camera className="size-6" />
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <input
            id={inputId}
            type="file"
            accept="image/*"
            capture="environment"
            className="peer sr-only"
            onChange={handleFileChange}
          />
          <label
            htmlFor={inputId}
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'cursor-pointer peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50',
            )}
          >
            <Camera aria-hidden="true" />
            {value ? t('photo.replace') : t('photo.take')}
          </label>
          {value && (
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>
              <X aria-hidden="true" />
              {t('photo.remove')}
            </Button>
          )}
        </div>
      </div>
      <p className="hidden text-xs text-muted-foreground sm:block">{t('photo.dropHint')}</p>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
