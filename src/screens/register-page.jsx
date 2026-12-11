import { Navigate, useNavigate } from 'react-router-dom'
import { BackButton } from '@/components/back-button.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { ToolDetailsForm } from '@/components/tool-details-form.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { addCategory } from '@/helpers/admin-actions.js'
import { formatToolCode, registerTool } from '@/helpers/tool-actions.js'

export function RegisterPage() {
  const { t } = useApp()
  const navigate = useNavigate()
  const { store, commit } = useToolData()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)

  if (currentUser?.role !== 'admin') return <Navigate to="/" replace />

  async function handleRegister(input) {
    let createdCode = ''
    await commit((current) => {
      const next = registerTool(current, input)
      createdCode = next.tools[0].code
      return next
    })
    navigate(`/tools/${createdCode}`)
  }

  async function handleAddCategory(name) {
    let categoryId = ''
    await commit((current) => {
      const next = addCategory(current, name)
      if (next.categories.length > current.categories.length) {
        categoryId = next.categories.find((category) => !current.categories.some((existing) => existing.id === category.id))?.id ?? ''
      }
      return next
    })
    return categoryId
  }

  return (
    <>
      <ScreenHeading
        title={t('register.title')}
        description={t('register.description', { code: formatToolCode(store.sequence + 1) })}
        actions={
          <BackButton to="/admin" />
        }
      />
      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <ToolDetailsForm
          categories={store.categories}
          onAddCategory={handleAddCategory}
          submitLabel={t('register.submit')}
          onSubmit={handleRegister}
          onCancel={() => navigate('/')}
        />
      </section>
    </>
  )
}
