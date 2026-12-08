import { Camera, X } from 'lucide-react'
import { useId, useState } from 'react'
import { Button, buttonVariants } from '@/components/ui/button.jsx'
import { useApp } from '@/context/app-context.jsx'
import { cn } from '@/lib/utils.js'

const MAX_EDGE_PX = 800
const JPEG_QUALITY = 0.8

async function compressImage(file) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_EDGE_PX / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', JPEG_QUALITY)
}

export function PhotoCapture({ value, onChange }) {
  const { t } = useApp()
  const inputId = useId()
  const [error, setError] = useState('')

  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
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

  return (
    <div className="flex flex-col gap-2">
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
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
