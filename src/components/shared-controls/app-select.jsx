import { Check, ChevronDown } from 'lucide-react'
import { Select } from '@base-ui/react/select'
import { selectClassName } from '@/components/form-input.jsx'
import { cn } from '@/helpers/common-helpers.js'

export function AppSelect({ id, value, onValueChange, options, placeholder, className, label, invalid = false }) {
  const selected = options.find((option) => option.value === value)

  return (
    <Select.Root value={value || null} onValueChange={(nextValue) => onValueChange(nextValue ?? '')}>
      <Select.Trigger id={id} aria-label={label} aria-invalid={invalid || undefined} aria-describedby={invalid ? `${id}-error` : undefined} className={cn(selectClassName, 'flex items-center justify-between gap-2 text-left', className)}>
        <Select.Value className="min-w-0 flex-1"><span className="block truncate">{selected?.label ?? placeholder}</span></Select.Value>
        <Select.Icon><ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner
          className="z-50 outline-none"
          sideOffset={4}
          align="start"
          alignItemWithTrigger={false}
        >
          <Select.Popup className="max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-xl shadow-black/20 outline-none transition-[opacity,transform] duration-150 data-[starting-style]:translate-y-1 data-[starting-style]:opacity-0 data-[ending-style]:translate-y-1 data-[ending-style]:opacity-0 motion-reduce:transition-none" style={{ width: 'min(var(--anchor-width), 32rem, calc(100vw - 2rem))' }}>
            <Select.List className="max-h-[min(18rem,45dvh)] overflow-y-auto p-1.5">
              {options.map((option) => (
                <Select.Item key={option.value} value={option.value} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground">
                  <Select.ItemIndicator className="grid size-4 shrink-0 place-items-center"><Check className="size-4 text-primary" /></Select.ItemIndicator>
                  <Select.ItemText className="min-w-0 whitespace-normal">{option.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
