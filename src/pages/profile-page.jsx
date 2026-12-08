import { PlusCircle } from 'lucide-react'
import { useState } from 'react'
import { Field, inputClassName } from '@/components/form-field.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { StatCard } from '@/components/stat-card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { updateCurrentUser } from '@/lib/toolbox.js'

export function ProfilePage() {
  const { t } = useApp()
  const { store, commit } = useToolbox()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  const [form, setForm] = useState({
    name: currentUser?.name ?? '',
    email: currentUser?.email ?? '',
    phone: currentUser?.phone ?? '',
    department: currentUser?.department ?? '',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const registeredCount = store.tools.filter((tool) => tool.registeredById === store.currentUserId).length

  function setField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const patch = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      department: form.department.trim(),
    }
    setSaving(true)
    setSaved(false)
    try {
      await commit((current) => updateCurrentUser(current, patch))
      setSaved(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <PageHeader title={t('profile.title')} description={t('profile.description')} />

      <div className="mb-6 max-w-sm">
        <StatCard label={t('profile.registered')} value={registeredCount} icon={PlusCircle} />
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-5 md:p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Field id="profile-name" label={t('profile.name')}>
            <input
              id="profile-name"
              required
              value={form.name}
              onChange={(event) => setField('name', event.target.value)}
              autoComplete="name"
              className={inputClassName}
            />
          </Field>
          <Field id="profile-email" label={t('profile.email')}>
            <input
              id="profile-email"
              type="email"
              value={form.email}
              onChange={(event) => setField('email', event.target.value)}
              autoComplete="email"
              className={inputClassName}
            />
          </Field>
          <Field id="profile-phone" label={t('profile.phone')}>
            <input
              id="profile-phone"
              type="tel"
              value={form.phone}
              onChange={(event) => setField('phone', event.target.value)}
              autoComplete="tel"
              className={inputClassName}
            />
          </Field>
          <Field id="profile-department" label={t('profile.department')}>
            <input
              id="profile-department"
              value={form.department}
              onChange={(event) => setField('department', event.target.value)}
              className={inputClassName}
            />
          </Field>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-border pt-5">
          {saved && (
            <p role="status" className="mr-auto text-sm text-muted-foreground">
              {t('profile.saved')}
            </p>
          )}
          <Button type="submit" disabled={saving}>
            {saving ? t('common.saving') : t('common.save')}
          </Button>
        </div>
      </form>
    </>
  )
}
