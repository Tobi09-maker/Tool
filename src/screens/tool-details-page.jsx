import { CalendarClock, Pencil } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BackButton } from '@/components/back-button.jsx'
import { ConfirmationButton } from '@/components/confirmation-button.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { MissingToolMessage } from '@/components/missing-tool-message.jsx'
import { buttonVariants } from '@/components/shared-controls/button.jsx'
import { ToolPhotoGallery } from '@/components/tool-photo-gallery.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { categoryLabel, displayToolName, formatDateOnly } from '@/helpers/translations.js'
import { deleteTool } from '@/helpers/tool-actions.js'

function getCalibrationStatus(validUntil) {
  if (!validUntil) return ''
  const [year, month, day] = validUntil.split('-').map(Number)
  const expiry = Date.UTC(year, month - 1, day)
  const today = new Date()
  const todayAtUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const daysRemaining = Math.floor((expiry - todayAtUtc) / 86400000)
  if (daysRemaining < 0) return 'expired'
  if (daysRemaining <= 30) return 'dueSoon'
  return 'valid'
}

export function ToolDetailsPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const { t, formatDate, language } = useApp()
  const { store, commit } = useToolData()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  const isAdmin = currentUser?.role === 'admin'
  const tool = store.tools.find((item) => item.code === code)

  if (!tool) return <MissingToolMessage />

  const category = store.categories.find((item) => item.id === tool.categoryId)
  const fields = [
    [t('toolDetails.code'), tool.code],
    ...(tool.nameEn ? [[t('form.nameEn'), tool.nameEn]] : []),
    ...(tool.nameMn ? [[t('form.nameMn'), tool.nameMn]] : []),
    [t('toolDetails.brand'), tool.brand || '—'],
    [t('toolDetails.model'), tool.model || '—'],
    [t('toolDetails.serial'), tool.serialNumber || '—'],
    [t('toolDetails.category'), category ? categoryLabel(category, t) : '—'],
    [t('toolDetails.exists'), tool.exists ? t('common.yes') : t('common.no')],
    [t('toolDetails.registered'), formatDate(tool.createdAt)],
    [t('toolDetails.updated'), formatDate(tool.updatedAt)],
  ]
  const calibrationFields = [
    [t('calibration.provider'), tool.calibrationProvider],
    [t('calibration.certificate'), tool.calibrationCertificateNumber],
    [t('calibration.date'), tool.calibratedAt && formatDateOnly(language, tool.calibratedAt)],
    [t('calibration.validUntil'), tool.calibrationValidUntil && formatDateOnly(language, tool.calibrationValidUntil)],
  ].filter(([, value]) => value)
  const calibrationStatus = getCalibrationStatus(tool.calibrationValidUntil)

  async function handleDelete() {
    await commit((current) => deleteTool(current, tool.id))
    navigate('/all-tools')
  }

  return (
    <>
      <div className="mb-4"><BackButton to="/all-tools" /></div>

      <ScreenHeading
        title={displayToolName(tool, language)}
        description={tool.code}
        actions={isAdmin && (
          <>
            <Link to={`/tools/${tool.code}/edit`} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              <Pencil aria-hidden="true" />
              {t('common.edit')}
            </Link>
            <ConfirmationButton
              label={t('common.delete')}
              confirmLabel={t('common.delete')}
              hint={t('toolDetails.deleteConfirm')}
              onConfirm={handleDelete}
            />
          </>
        )}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
        <ToolPhotoGallery tool={tool} />

        <section className="rounded-xl border border-border bg-card p-5 md:p-6">
          <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {fields.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-sm break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 border-t border-border pt-5">
            <h2 className="text-xs font-medium text-muted-foreground">{t('toolDetails.description')}</h2>
            <p className="mt-1 text-sm text-pretty">{tool.description || t('toolDetails.noDescription')}</p>
          </div>
          {calibrationFields.length > 0 && (
            <div className="mt-6 border-t border-border pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-sm font-semibold">
                  <CalendarClock className="size-4 text-primary" aria-hidden="true" />
                  {t('calibration.title')}
                </h2>
                {calibrationStatus && (
                  <span className={
                    calibrationStatus === 'expired'
                      ? 'rounded-full bg-destructive/10 px-2.5 py-1 text-xs font-medium text-destructive'
                      : calibrationStatus === 'dueSoon'
                        ? 'rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300'
                        : 'rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300'
                  }>
                    {t(`calibration.${calibrationStatus}`)}
                  </span>
                )}
              </div>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {calibrationFields.map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
                    <dd className="mt-1 text-sm break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
