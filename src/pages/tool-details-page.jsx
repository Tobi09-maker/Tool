import { Pencil, Wrench } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BackLink } from '@/components/back-link.jsx'
import { ConfirmButton } from '@/components/confirm-button.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { ToolNotFound } from '@/components/tool-not-found.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { categoryLabel } from '@/lib/i18n.js'
import { deleteTool } from '@/lib/toolbox.js'

export function ToolDetailsPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const { t, formatDate } = useApp()
  const { store, commit } = useToolbox()
  const tool = store.tools.find((item) => item.code === code)

  if (!tool) return <ToolNotFound />

  const category = store.categories.find((item) => item.id === tool.categoryId)
  const fields = [
    [t('toolDetails.code'), tool.code],
    [t('toolDetails.brand'), tool.brand || '—'],
    [t('toolDetails.model'), tool.model || '—'],
    [t('toolDetails.serial'), tool.serialNumber || '—'],
    [t('toolDetails.category'), category ? categoryLabel(category, t) : '—'],
    [t('toolDetails.exists'), tool.exists ? t('common.yes') : t('common.no')],
    [t('toolDetails.registered'), formatDate(tool.createdAt)],
    [t('toolDetails.updated'), formatDate(tool.updatedAt)],
  ]

  async function handleDelete() {
    await commit((current) => deleteTool(current, tool.id))
    navigate('/all-tools')
  }

  return (
    <>
      <div className="mb-4"><BackLink to="/all-tools" /></div>

      <PageHeader
        title={tool.name}
        description={tool.code}
        actions={
          <>
            <Link to={`/tools/${tool.code}/edit`} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              <Pencil aria-hidden="true" />
              {t('common.edit')}
            </Link>
            <ConfirmButton
              label={t('common.delete')}
              confirmLabel={t('common.delete')}
              hint={t('toolDetails.deleteConfirm')}
              onConfirm={handleDelete}
            />
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
        <section className="rounded-xl border border-border bg-card p-5">
          {tool.photo ? (
            <img src={tool.photo} alt={tool.name} className="aspect-square w-full rounded-lg border border-border object-cover" />
          ) : (
            <div
              role="img"
              aria-label={t('toolDetails.photoEmpty')}
              className="grid aspect-square w-full place-items-center rounded-lg border border-dashed border-border bg-muted text-muted-foreground"
            >
              <Wrench className="size-8" aria-hidden="true" />
            </div>
          )}
        </section>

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
        </section>
      </div>
    </>
  )
}
