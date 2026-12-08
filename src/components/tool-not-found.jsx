import { SearchX } from 'lucide-react'
import { EmptyState } from '@/components/empty-state.jsx'
import { BackLink } from '@/components/back-link.jsx'
import { useApp } from '@/context/app-context.jsx'

export function ToolNotFound() {
  const { t } = useApp()

  return (
    <EmptyState
      icon={SearchX}
      title={t('toolDetails.notFoundTitle')}
      description={t('toolDetails.notFoundDescription')}
      action={
        <BackLink to="/all-tools" />
      }
    />
  )
}
