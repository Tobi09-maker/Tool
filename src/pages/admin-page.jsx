import { ArrowRight, PlusCircle, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BackLink } from '@/components/back-link.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { useApp } from '@/context/app-context.jsx'

const adminLinks = [
  { to: '/users', labelKey: 'nav.users', descriptionKey: 'admin.usersDescription', icon: Users },
  { to: '/register', labelKey: 'dashboard.registerTool', descriptionKey: 'admin.registerDescription', icon: PlusCircle },
]

export function AdminPage() {
  const { t } = useApp()

  return (
    <>
      <PageHeader
        title={t('admin.title')}
        description={t('admin.description')}
        actions={
          <BackLink to="/" />
        }
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {adminLinks.map(({ to, labelKey, descriptionKey, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group flex min-h-52 flex-col rounded-2xl border border-border bg-gradient-to-br from-card to-muted/40 p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
            </span>
            <span className="mt-6 block text-base font-semibold tracking-tight">{t(labelKey)}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{t(descriptionKey)}</span>
          </Link>
        ))}
      </div>
    </>
  )
}
