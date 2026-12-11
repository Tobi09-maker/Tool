import { ArrowRight, Boxes, Camera, Download, FileSpreadsheet, PlusCircle, Users } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { BackButton } from '@/components/back-button.jsx'
import { Button } from '@/components/shared-controls/button.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { downloadToolRegister } from '@/helpers/tool-register-export.js'

const adminLinks = [
  { to: '/all-tools', labelKey: 'admin.manageTools', descriptionKey: 'admin.manageToolsDescription', icon: Boxes },
  { to: '/admin/accounts', labelKey: 'accounts.title', descriptionKey: 'admin.usersDescription', icon: Users },
  { to: '/register', labelKey: 'dashboard.registerTool', descriptionKey: 'admin.registerDescription', icon: PlusCircle },
  { to: '/admin/confirmation-photos', labelKey: 'admin.confirmationPhotos', descriptionKey: 'admin.confirmationPhotosDescription', icon: Camera },
]

export function AdminPage() {
  const { t } = useApp()
  const { store } = useToolData()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  const isAdmin = currentUser?.role === 'admin'
  if (!isAdmin) return <Navigate to="/" replace />

  return (
    <>
      <ScreenHeading
        title={t('admin.title')}
        description={t('admin.description')}
        actions={
          <BackButton to="/" />
        }
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {adminLinks.map(({ to, labelKey, descriptionKey, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="interactive-card group flex min-h-52 flex-col rounded-2xl border border-border bg-gradient-to-br from-card to-muted/40 p-6 shadow-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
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
        {isAdmin && (
          <div className="interactive-card flex min-h-52 flex-col rounded-2xl border border-border bg-gradient-to-br from-card to-muted/40 p-6 shadow-sm">
            <span className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <FileSpreadsheet className="size-5" aria-hidden="true" />
              </span>
              <Download className="size-4 text-muted-foreground" aria-hidden="true" />
            </span>
            <span className="mt-6 block text-base font-semibold tracking-tight">{t('admin.exportTitle')}</span>
            <span className="mt-1 block flex-1 text-sm leading-relaxed text-muted-foreground">{t('admin.exportDescription')}</span>
            <Button type="button" className="mt-4 w-full sm:w-fit" onClick={() => downloadToolRegister(store)}>
              <Download aria-hidden="true" />
              {t('admin.exportButton')}
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
