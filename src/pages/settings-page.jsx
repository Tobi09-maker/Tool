import { ConfirmButton } from '@/components/confirm-button.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'
import { createSeedStore } from '@/lib/seed.js'
import { cn } from '@/lib/utils.js'

const LANGUAGE_OPTIONS = [
  { value: 'en', labelKey: 'settings.english' },
  { value: 'mn', labelKey: 'settings.mongolian' },
]

const THEME_OPTIONS = [
  { value: 'light', labelKey: 'settings.light' },
  { value: 'dark', labelKey: 'settings.dark' },
  { value: 'system', labelKey: 'settings.system' },
]

function ChoiceGroup({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50',
              value === option.value
                ? 'border-primary bg-primary/10 text-foreground'
                : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function SettingsPage() {
  const { t, language, theme, setLanguage, setTheme } = useApp()
  const { commit } = useToolbox()

  async function handleResetData() {
    await commit((current) => ({ ...createSeedStore(), settings: current.settings }))
  }

  return (
    <>
      <PageHeader title={t('settings.title')} description={t('settings.description')} />

      <div className="flex flex-col gap-6">
        <section className="flex flex-col gap-6 rounded-xl border border-border bg-card p-5 md:p-6">
          <ChoiceGroup
            legend={t('settings.language')}
            name="language"
            value={language}
            onChange={setLanguage}
            options={LANGUAGE_OPTIONS.map((option) => ({ value: option.value, label: t(option.labelKey) }))}
          />
          <ChoiceGroup
            legend={t('settings.theme')}
            name="theme"
            value={theme}
            onChange={setTheme}
            options={THEME_OPTIONS.map((option) => ({ value: option.value, label: t(option.labelKey) }))}
          />
        </section>

        <section className="rounded-xl border border-border bg-card p-5 md:p-6">
          <h2 className="text-sm font-semibold">{t('settings.dataTitle')}</h2>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium">{t('settings.resetTitle')}</p>
              <p className="text-sm text-muted-foreground">{t('settings.resetDescription')}</p>
            </div>
            <ConfirmButton
              label={t('settings.reset')}
              confirmLabel={t('settings.reset')}
              hint={t('settings.resetConfirm')}
              onConfirm={handleResetData}
            />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{t('settings.storageNote')}</p>
        </section>
      </div>
    </>
  )
}
