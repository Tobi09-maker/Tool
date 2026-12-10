import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { cn } from '@/helpers/common-helpers.js'

export function BackButton({ to }) {
  const { t } = useApp()

  return (
    <Link
      to={to}
      aria-label={t('common.back')}
      className={cn(
        buttonVariants({ variant: 'outline', size: 'default' }),
        'relative z-10 hidden min-h-11 w-fit shrink-0 whitespace-nowrap border-primary/25 bg-primary/5 text-primary shadow-sm hover:border-primary/45 hover:bg-primary/10',
        'min-[1200px]:inline-flex',
      )}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {t('common.back')}
    </Link>
  )
}
