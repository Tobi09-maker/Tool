import { Wrench } from 'lucide-react'
import { cn } from '@/lib/utils.js'

export function ToolThumbnail({ photo, alt, className }) {
  if (photo) {
    return (
      <img
        src={photo}
        alt={alt}
        loading="lazy"
        className={cn('size-12 shrink-0 rounded-lg border border-border object-cover', className)}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-12 shrink-0 place-items-center rounded-lg border border-border bg-muted text-muted-foreground',
        className,
      )}
    >
      <Wrench className="size-5" />
    </span>
  )
}
