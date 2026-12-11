import { Wrench } from 'lucide-react'
import { cn } from '@/helpers/common-helpers.js'

export function ToolImage({ photo, alt, className, size = 'small' }) {
  const imageSize = size === 'large'
    ? 'aspect-[16/9] w-full'
    : 'size-14 shrink-0 rounded-xl border border-border/80 shadow-sm'

  if (photo) {
    return (
      <img
        src={photo}
        alt={alt}
        loading="lazy"
        className={cn(imageSize, 'bg-muted object-cover', className)}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid place-items-center bg-muted text-muted-foreground',
        imageSize,
        className,
      )}
    >
      <Wrench className={size === 'large' ? 'size-12' : 'size-7'} />
    </span>
  )
}
