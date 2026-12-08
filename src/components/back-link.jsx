import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button.jsx'
import { useApp } from '@/context/app-context.jsx'

export function BackLink({ to }) {
  const { t } = useApp()

  return (
    <Link to={to} className={buttonVariants({ variant: 'outline' })}>
      <ArrowLeft aria-hidden="true" />
      {t('common.back')}
    </Link>
  )
}
