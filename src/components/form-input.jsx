import { cn } from '@/helpers/common-helpers.js'

const fieldBaseClassName =
  'w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive disabled:opacity-50'

export const inputClassName = cn(fieldBaseClassName, 'h-9')
export const selectClassName = cn(fieldBaseClassName, 'h-9 pr-8')
export const textareaClassName = cn(fieldBaseClassName, 'min-h-24 py-2')

export function Field({ id, label, error, className, children }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
