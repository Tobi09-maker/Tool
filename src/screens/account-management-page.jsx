import { ChevronDown, KeyRound } from 'lucide-react'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { BackButton } from '@/components/back-button.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { Button } from '@/components/shared-controls/button.jsx'
import { inputClassName } from '@/components/form-input.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { addUser, updateUserPassword } from '@/helpers/admin-actions.js'
import { hashPassword } from '@/helpers/password-hash.js'
import { getInitials } from '@/helpers/common-helpers.js'
import { PasswordChangePanel } from '@/components/password-change-panel.jsx'

export function AccountManagementPage() {
  const { t } = useApp()
  const { store, commit } = useToolData()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('member')
  const [passwordUserId, setPasswordUserId] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')

  if (currentUser?.role !== 'admin') return <Navigate to="/" replace />

  async function handleAdd(event) {
    event.preventDefault()
    if (store.users.some((user) => user.email.toLowerCase() === email.trim().toLowerCase())) {
      setError(t('users.duplicateEmail'))
      return
    }
    try {
      const passwordData = await hashPassword(password)
      await commit((current) => addUser(current, { name, email, department, role, ...passwordData }))
      setName('')
      setEmail('')
      setDepartment('')
      setPassword('')
      setRole('member')
      setError('')
    } catch {
      setError(t('users.passwordFailed'))
    }
  }

  async function handlePasswordChange(event, userId) {
    event.preventDefault()
    try {
      const passwordData = await hashPassword(newPassword)
      await commit((current) => updateUserPassword(current, userId, passwordData))
      setPasswordUserId('')
      setNewPassword('')
      setError('')
    } catch {
      setError(t('users.passwordFailed'))
    }
  }

  return <>
    <ScreenHeading title={t('accounts.title')} description={t('accounts.description')} actions={<BackButton to="/admin" />} />
    <p className="mb-6 rounded-lg border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">{t('users.demoNotice')}</p>
    <form onSubmit={handleAdd} className="mb-6 grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-3">
      <input value={name} onChange={(event) => setName(event.target.value)} placeholder={t('users.name')} required className={inputClassName} />
      <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('users.email')} required className={inputClassName} />
      <input value={department} onChange={(event) => setDepartment(event.target.value)} placeholder={t('users.department')} className={inputClassName} />
      <select value={role} onChange={(event) => setRole(event.target.value)} aria-label={t('users.role')} className={inputClassName}>
        <option value="member">{t('users.member')}</option><option value="admin">{t('users.admin')}</option>
      </select>
      <input type="password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={t('users.password')} required className={inputClassName} />
      <Button type="submit" disabled={!name.trim() || !email.trim() || password.length < 8}>{t('users.add')}</Button>
      {error && <p role="alert" className="text-sm text-destructive sm:col-span-2 lg:col-span-3">{error}</p>}
    </form>
    <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
      {store.users.map((user) => <li key={user.id} className="flex flex-wrap items-center gap-4 px-4 py-3">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold">{getInitials(user.name)}</span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-sm font-medium"><span className="truncate">{user.name}</span>{user.id === store.currentUserId && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">{t('users.you')}</span>}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}{user.department && ` · ${user.department}`}</p>
        </div>
        <span className="text-sm">{t(`users.${user.role}`)}</span>
        <Button type="button" variant={passwordUserId === user.id ? 'secondary' : 'outline'} aria-expanded={passwordUserId === user.id}
          aria-controls={`password-change-${user.id}`} onClick={() => { setPasswordUserId(passwordUserId === user.id ? '' : user.id); setNewPassword(''); setError('') }}>
          <KeyRound aria-hidden="true" />{t('users.changePassword')}
          <ChevronDown aria-hidden="true" className={`transition-transform duration-300 motion-reduce:transition-none ${passwordUserId === user.id ? 'rotate-180' : ''}`} />
        </Button>
        <PasswordChangePanel id={`password-change-${user.id}`} open={passwordUserId === user.id} password={newPassword}
          onPasswordChange={(event) => setNewPassword(event.target.value)} onSubmit={(event) => handlePasswordChange(event, user.id)} />
      </li>)}
    </ul>
  </>
}
