import { FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/empty-state.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { useApp } from '@/context/app-context.jsx'

export function NotFoundPage() {
  const { t } = useApp()

  return (
    <EmptyState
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
