import { useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '@/components/page-header.jsx'
import { ToolForm } from '@/components/tool-form.jsx'
import { ToolNotFound } from '@/components/tool-not-found.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { updateTool } from '@/lib/toolbox.js'

export function EditToolPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const { t } = useApp()
  const { store, commit } = useToolbox()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  const requireProof = currentUser?.role !== 'admin'
  const tool = store.tools.find((item) => item.code === code)

  if (!tool) return <ToolNotFound />

  async function handleSave(input) {
    await commit((current) => updateTool(current, tool.id, input))
    navigate(`/tools/${tool.code}`)
  }

  return (
    <>
      <PageHeader title={t('editTool.title')} description={t('editTool.description', { code: tool.code })} />
      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <ToolForm
          initialValues={{
            name: tool.name,
            brand: tool.brand,
            model: tool.model,
            serialNumber: tool.serialNumber,
            categoryId: tool.categoryId,
            description: tool.description,
            photo: tool.photo,
            exists: tool.exists,
          }}
          categories={store.categories}
          submitLabel={t('common.save')}
          onSubmit={handleSave}
          onCancel={() => navigate(`/tools/${tool.code}`)}
          requireProof={requireProof}
        />
      </section>
    </>
  )
}
