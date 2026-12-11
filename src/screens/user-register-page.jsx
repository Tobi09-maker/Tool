import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { ToolDetailsForm } from '@/components/tool-details-form.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { confirmToolPresent } from '@/helpers/tool-actions.js'
import { displayToolName } from '@/helpers/translations.js'
import { Field } from '@/components/form-input.jsx'
import { ToolSelect } from '@/components/shared-controls/tool-select.jsx'

export function UserRegisterPage() {
  const { t, language } = useApp()
  const navigate = useNavigate()
  const { store, commit } = useToolData()
  const [selectedToolId, setSelectedToolId] = useState(store.tools[0]?.id ?? '')
  const selectedTool = store.tools.find((tool) => tool.id === selectedToolId)

  async function handleRegister(input) {
    await commit((current) => {
      return confirmToolPresent(current, selectedToolId, input.photo)
    })
    navigate(`/tools/${selectedTool.code}`)
  }

  return (
    <>
      <ScreenHeading title={t('register.userTitle')} description={t('register.userDescription')} />
      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        {store.tools.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('register.noTools')}</p>
        ) : (
          <div className="mb-5">
            <Field id="existing-tool" label={t('register.selectTool')}>
              <ToolSelect
                id="existing-tool"
                value={selectedToolId}
                onValueChange={setSelectedToolId}
                tools={store.tools.map((tool) => ({ ...tool, label: `${tool.code} - ${displayToolName(tool, language)}` }))}
              />
            </Field>
          </div>
        )}
        {selectedTool && (
          <ToolDetailsForm
            categories={store.categories}
            submitLabel={t('register.verify')}
            onSubmit={handleRegister}
            onCancel={() => navigate('/')}
            requireProof
            initialValues={{ exists: false }}
          />
        )}
      </section>
    </>
  )
}
