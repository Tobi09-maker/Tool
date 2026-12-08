import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/page-header.jsx'
import { ToolForm } from '@/components/tool-form.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { registerTool } from '@/lib/toolbox.js'

export function UserRegisterPage() {
  const { t } = useApp()
  const navigate = useNavigate()
  const { store, commit } = useToolbox()

  async function handleRegister(input) {
    let createdCode = ''
    await commit((current) => {
      const next = registerTool(current, {
        ...input,
        name: t('register.userToolName'),
      })
      createdCode = next.tools[0].code
      return next
    })
    navigate(`/tools/${createdCode}`)
  }

  return (
    <>
      <PageHeader title={t('register.userTitle')} description={t('register.userDescription')} />
      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <ToolForm
          categories={store.categories}
          submitLabel={t('register.submit')}
          onSubmit={handleRegister}
          onCancel={() => navigate('/')}
          requireProof
          initialValues={{ exists: false }}
        />
      </section>
    </>
  )
}
