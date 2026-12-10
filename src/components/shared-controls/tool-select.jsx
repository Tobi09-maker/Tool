import { Check, ChevronsUpDown } from 'lucide-react'
import { Select } from '@base-ui/react/select'
import { selectClassName } from '@/components/form-input.jsx'
import { cn } from '@/helpers/common-helpers.js'

export function ToolSelect({ id, value, onValueChange, tools }) {
  return (
    <Select.Root value={value} onValueChange={onValueChange}>
      <Select.Trigger id={id} className={cn(selectClassName, 'flex items-center justify-between gap-2 text-left')}>
        <Select.Value>{tools.find((tool) => tool.id === value)?.label}</Select.Value>
        <Select.Icon><ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="z-50 outline-none" sideOffset={4} align="start">
          <Select.Popup className="w-[var(--anchor-width)] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-xl shadow-black/20 outline-none transition-[opacity,transform] duration-150 data-[starting-style]:translate-y-1 data-[starting-style]:opacity-0 data-[ending-style]:translate-y-1 data-[ending-style]:opacity-0 motion-reduce:transition-none">
            <Select.List className="max-h-[min(18rem,50dvh)] overflow-y-auto p-1.5">
              {tools.map((tool) => (
                <Select.Item key={tool.id} value={tool.id} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground">
                  <Select.ItemIndicator className="grid size-4 shrink-0 place-items-center"><Check className="size-4 text-primary" /></Select.ItemIndicator>
                  <Select.ItemText className="min-w-0 truncate">{tool.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
