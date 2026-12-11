import { AppSelect } from '@/components/shared-controls/app-select.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function ToolSelect({ id, value, onValueChange, tools }) {
  const { t } = useApp()
  return <AppSelect id={id} value={value} onValueChange={onValueChange} options={tools.map((tool) => ({ value: tool.id, label: tool.label }))} placeholder={t('form.select')} />
}
