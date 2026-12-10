import { inputClassName } from '@/components/form-input.jsx'
import { Button } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function PasswordChangePanel({ id, open, password, onPasswordChange, onSubmit }) {
  const { t } = useApp()
  return (
    <div id={id} aria-hidden={!open} inert={open ? undefined : true}
      className={`grid w-full overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
      <div className="min-h-0 overflow-hidden">
        <form onSubmit={onSubmit} className="grid gap-2 rounded-xl border border-primary/15 bg-gradient-to-br from-muted/50 to-card p-3 shadow-sm sm:grid-cols-[1fr_auto]">
          <label className="sr-only" htmlFor={`${id}-input`}>{t('users.newPassword')}</label>
          <input id={`${id}-input`} type="password" autoComplete="new-password" minLength={8} required disabled={!open}
            value={password} onChange={onPasswordChange} placeholder={t('users.newPassword')} className={inputClassName} />
          <Button type="submit" disabled={!open || password.length < 8}>{t('users.savePassword')}</Button>
        </form>
      </div>
    </div>
  )
}
