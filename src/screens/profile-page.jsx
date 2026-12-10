import { Camera } from 'lucide-react'
import { useId, useState } from 'react'
import { Field, inputClassName } from '@/components/form-input.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { Button } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { updateCurrentUser } from '@/helpers/admin-actions.js'
import { compressImage } from '@/helpers/image-compression.js'
import { getInitials } from '@/helpers/common-helpers.js'

export function ProfilePage() {
  const { t } = useApp()
  const { store, commit } = useToolData()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  const [form, setForm] = useState({
    name: currentUser?.name ?? '',
    email: currentUser?.email ?? '',
    phone: currentUser?.phone ?? '',
    department: currentUser?.department ?? '',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [photoError, setPhotoError] = useState('')
  const photoInputId = useId()

  async function handlePhotoChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPhotoError(t('photo.invalid'))
      return
    }
    try {
      const avatar = await compressImage(file)
      await commit((current) => updateCurrentUser(current, { avatar }))
      setPhotoError('')
    } catch {
      setPhotoError(t('photo.failed'))
    }
  }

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
      <ScreenHeading title={t('profile.title')} description={t('profile.description')} />

      <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-5 md:p-6">
        <div className="mb-7 flex flex-col items-center gap-3 border-b border-border pb-6 sm:flex-row sm:items-center">
          <div className="relative">
            <span className="grid size-28 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-400 p-[3px] shadow-lg shadow-rose-500/15">
              <span className="grid size-full place-items-center overflow-hidden rounded-full bg-card text-2xl font-semibold text-muted-foreground">
                {currentUser?.avatar ? <img src={currentUser.avatar} alt={t('profile.photo')} className="size-full object-cover" /> : getInitials(currentUser?.name)}
              </span>
            </span>
            <label htmlFor={photoInputId} title={t('profile.changePhoto')} className="absolute right-0 bottom-0 grid size-9 cursor-pointer place-items-center rounded-full border-2 border-card bg-primary text-primary-foreground shadow-md transition-transform hover:scale-110">
              <Camera className="size-4" aria-hidden="true" />
              <span className="sr-only">{t('profile.changePhoto')}</span>
            </label>
            <input id={photoInputId} type="file" accept="image/*" className="sr-only" onChange={handlePhotoChange} />
          </div>
          <div className="text-center sm:ml-2 sm:text-left">
            <p className="text-base font-semibold">{currentUser?.name}</p>
            <p className="text-sm text-muted-foreground">{currentUser?.email}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t('profile.photoHelp')}</p>
            {photoError && <p role="alert" className="mt-1 text-xs text-destructive">{photoError}</p>}
          </div>
        </div>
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
