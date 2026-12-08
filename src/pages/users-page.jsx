import { useState } from 'react'
import { BackLink } from '@/components/back-link.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { ConfirmButton } from '@/components/confirm-button.jsx'
import { Button } from '@/components/ui/button.jsx'
import { inputClassName } from '@/components/form-field.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { addUser, deleteUser } from '@/lib/toolbox.js'
import { getInitials } from '@/lib/utils.js'

export function UsersPage() {
  const { t } = useApp()
  const { store, commit } = useToolbox()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  const canManageUsers = currentUser?.role === 'admin'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [error, setError] = useState('')

  async function handleAdd(event) {
    event.preventDefault()
    if (store.users.some((user) => user.email.toLowerCase() === email.trim().toLowerCase())) {
      setError(t('users.duplicateEmail'))
      return
    }
    if (!name.trim() || !email.trim()) return
    await commit((current) => addUser(current, { name, email, department }))
    setName('')
    setEmail('')
    setDepartment('')
    setError('')
  }

  return (
    <>
      <PageHeader
        title={t('users.title')}
        description={t('users.description')}
        actions={
          <BackLink to="/admin" />
        }
      />
      <p className="mb-6 rounded-lg border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
        {t('users.demoNotice')}
      </p>
      {canManageUsers && <form onSubmit={handleAdd} className="mb-6 grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <label className="sr-only" htmlFor="user-name">{t('users.name')}</label>
        <input id="user-name" value={name} onChange={(event) => setName(event.target.value)} placeholder={t('users.name')} required className={inputClassName} />
        <label className="sr-only" htmlFor="user-email">{t('users.email')}</label>
        <input id="user-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('users.email')} required className={inputClassName} />
        <label className="sr-only" htmlFor="user-department">{t('users.department')}</label>
        <input id="user-department" value={department} onChange={(event) => setDepartment(event.target.value)} placeholder={t('users.department')} className={inputClassName} />
        <Button type="submit" disabled={!name.trim() || !email.trim()}>{t('users.add')}</Button>
        {error && <p role="alert" className="text-sm text-destructive sm:col-span-2 lg:col-span-4">{error}</p>}
      </form>}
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
              {canManageUsers && <ConfirmButton
                label={t('users.delete')}
                confirmLabel={t('users.delete')}
                hint={isCurrent ? t('users.cannotDeleteCurrent') : t('users.deleteConfirm')}
                disabled={isCurrent}
                onConfirm={() => commit((current) => deleteUser(current, user.id))}
              />}
            </li>
          )
        })}
      </ul>
    </>
  )
}
