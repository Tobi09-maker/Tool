import { FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyMessage } from '@/components/empty-message.jsx'
import { buttonVariants } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function NotFoundPage() {
  const { t } = useApp()

  return (
    <EmptyMessage
      icon={FileQuestion}
      title={t('notFound.title')}
      description={t('notFound.description')}
      action={
        <Link to="/" className={buttonVariants()}>
          {t('notFound.home')}
        </Link>
      }
    />
  )
}
