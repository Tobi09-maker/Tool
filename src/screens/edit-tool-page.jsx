import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { ToolDetailsForm } from '@/components/tool-details-form.jsx'
import { MissingToolMessage } from '@/components/missing-tool-message.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { updateTool } from '@/helpers/tool-actions.js'

export function EditToolPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const { t } = useApp()
  const { store, commit } = useToolData()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  const tool = store.tools.find((item) => item.code === code)

  if (!tool) return <MissingToolMessage />
  if (currentUser?.role !== 'admin') return <Navigate to={`/tools/${code}`} replace />

  async function handleSave(input) {
    await commit((current) => updateTool(current, tool.id, input))
    navigate(`/tools/${tool.code}`)
  }

  return (
    <>
      <ScreenHeading title={t('editTool.title')} description={t('editTool.description', { code: tool.code })} />
      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <ToolDetailsForm
          initialValues={{
            name: tool.name,
            nameEn: tool.nameEn ?? (!tool.nameMn && !/[А-Яа-яЁёӨөҮү]/u.test(tool.name ?? '') ? tool.name ?? '' : ''),
            nameMn: tool.nameMn ?? (!tool.nameEn && /[А-Яа-яЁёӨөҮү]/u.test(tool.name ?? '') ? tool.name ?? '' : ''),
            brand: tool.brand,
            model: tool.model,
            serialNumber: tool.serialNumber,
            categoryId: tool.categoryId,
            description: tool.description,
            photo: tool.photo,
            exists: tool.exists,
            calibrationProvider: tool.calibrationProvider,
            calibrationCertificateNumber: tool.calibrationCertificateNumber,
            calibratedAt: tool.calibratedAt,
            calibrationValidUntil: tool.calibrationValidUntil,
          }}
          categories={store.categories}
          submitLabel={t('common.save')}
          onSubmit={handleSave}
          onCancel={() => navigate(`/tools/${tool.code}`)}
        />
      </section>
    </>
  )
}
