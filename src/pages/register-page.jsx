import { useNavigate } from 'react-router-dom'
import { BackLink } from '@/components/back-link.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { ToolForm } from '@/components/tool-form.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { formatToolCode, registerTool } from '@/lib/toolbox.js'

export function RegisterPage() {
  const { t } = useApp()
  const navigate = useNavigate()
  const { store, commit } = useToolbox()

  async function handleRegister(input) {
    let createdCode = ''
    await commit((current) => {
      const next = registerTool(current, input)
      createdCode = next.tools[0].code
      return next
    })
    navigate(`/tools/${createdCode}`)
  }

  return (
    <>
      <PageHeader
        title={t('register.title')}
        description={t('register.description', { code: formatToolCode(store.sequence + 1) })}
        actions={
          <BackLink to="/admin" />
        }
      />
      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <ToolForm
          categories={store.categories}
          submitLabel={t('register.submit')}
          onSubmit={handleRegister}
          onCancel={() => navigate('/')}
        />
      </section>
    </>
  )
}
