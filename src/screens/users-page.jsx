import { ScreenHeading } from '@/components/screen-heading.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { getInitials } from '@/helpers/common-helpers.js'

export function UsersPage() {
  const { t } = useApp()
  const { store } = useToolData()

  return (
    <>
      <ScreenHeading
        title={t('users.title')}
        description={t('users.description')}
      />
      <p className="mb-6 rounded-lg border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
        {t('users.demoNotice')}
      </p>
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {store.users.map((user) => {
          const isCurrent = user.id === store.currentUserId
          return (
            <li key={user.id} className="flex flex-wrap items-center gap-4 px-4 py-3">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold">
                {getInitials(user.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <span className="truncate">{user.name}</span>
                  {isCurrent && <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">{t('users.you')}</span>}
                </p>
                <p className="truncate text-xs text-muted-foreground">{user.email}{user.department && ` · ${user.department}`}</p>
              </div>
              <div className="shrink-0 text-right text-sm">
                <p>{t(`users.${user.role}`)}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
