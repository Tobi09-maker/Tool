import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/shared-controls/button.jsx'
import { Field, inputClassName } from '@/components/form-input.jsx'
import { CalibrationFields } from '@/components/calibration-fields.jsx'
import { ToolCategoryField } from '@/components/tool-category-field.jsx'
import { ToolIdentityFields } from '@/components/tool-identity-fields.jsx'
import { ToolPhotoSection } from '@/components/tool-photo-section.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { toToolInput, validateToolInput } from '@/helpers/tool-actions.js'

const EMPTY_VALUES = {
  name: '', brand: '', model: '', serialNumber: '', categoryId: '',
  description: '', photo: null, exists: true, calibrationProvider: '',
  calibrationCertificateNumber: '', calibratedAt: '', calibrationValidUntil: '',
}

export function ToolDetailsForm({ initialValues, categories, submitLabel, onSubmit, onCancel, onAddCategory, requireProof = false }) {
  const { t } = useApp()
  const [values, setValues] = useState(() => ({ ...EMPTY_VALUES, ...initialValues }))
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)
  const [showCalibration, setShowCalibration] = useState(() => Boolean(
    initialValues?.calibrationProvider || initialValues?.calibrationCertificateNumber
      || initialValues?.calibratedAt || initialValues?.calibrationValidUntil,
  ))

  function setField(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function fieldProps(field) {
    return { id: `tool-${field}`, value: values[field] ?? '', onChange: (event) => setField(field, event.target.value) }
  }

  function errorProps(field) {
    return errors[field] ? { 'aria-invalid': true, 'aria-describedby': `tool-${field}-error` } : {}
  }

  function errorText(field) {
    return errors[field] ? t(errors[field]) : undefined
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const input = toToolInput(values)
    const nextErrors = validateToolInput(input, { requireProof })
    setErrors(nextErrors)
    setSaveError('')
    if (Object.keys(nextErrors).length) return
    setSaving(true)
    try {
      await onSubmit(input)
    } catch {
      setSaveError(t('form.saveFailed'))
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <ToolPhotoSection photo={values.photo} onChange={(photo) => setField('photo', photo)} requireProof={requireProof} error={errors.photo} />
      {requireProof && <div className="rounded-xl border border-border bg-card p-4">
        <label htmlFor="tool-exists" className="group flex min-h-16 cursor-pointer items-center gap-4 rounded-lg border border-transparent px-3 text-sm font-medium transition-colors hover:border-primary/20 hover:bg-accent/40 has-[:checked]:border-primary/25 has-[:checked]:bg-primary/[0.04]">
          <span className="relative grid size-6 shrink-0 place-items-center">
            <input
              id="tool-exists"
              type="checkbox"
              checked={values.exists}
              onChange={(event) => setField('exists', event.target.checked)}
              aria-invalid={Boolean(errors.exists)}
              className="peer size-6 cursor-pointer appearance-none rounded-md border-2 border-input bg-background shadow-sm transition-all checked:border-primary checked:bg-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
            <Check className="pointer-events-none absolute size-4 scale-75 text-primary-foreground opacity-0 transition-all duration-150 peer-checked:scale-100 peer-checked:opacity-100" aria-hidden="true" />
          </span>
          <span>{t('form.exists')}</span>
        </label>
        {errors.exists && <p role="alert" className="mt-1 text-xs text-destructive">{t(errors.exists)}</p>}
      </div>}

      {!requireProof && <div className="grid gap-5 md:grid-cols-2">
        <ToolIdentityFields fieldProps={fieldProps} errorProps={errorProps} errorText={errorText} />
        <ToolCategoryField
          categoryId={values.categoryId}
          categories={categories}
          setField={setField}
          onAddCategory={onAddCategory}
          error={errorText('categoryId')}
          errorProps={errorProps('categoryId')}
        />
        <CalibrationFields
          values={values}
          fieldProps={fieldProps}
          errorProps={errorProps}
          errorText={errorText}
          open={showCalibration}
          setOpen={setShowCalibration}
        />
      </div>}

      {saveError && <p role="alert" className="text-sm text-destructive">{saveError}</p>}
      <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-5">
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>{t('common.cancel')}</Button>}
        <Button type="submit" disabled={saving}>{saving ? t('common.saving') : submitLabel}</Button>
      </div>
    </form>
  )
}
