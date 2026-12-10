import { SearchX } from 'lucide-react'
import { EmptyMessage } from '@/components/empty-message.jsx'
import { BackButton } from '@/components/back-button.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function MissingToolMessage() {
  const { t } = useApp()

  return (
    <EmptyMessage
      icon={SearchX}
      title={t('toolDetails.notFoundTitle')}
      description={t('toolDetails.notFoundDescription')}
      action={
        <BackButton to="/all-tools" />
      }
    />
  )
}
