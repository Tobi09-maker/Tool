import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import {
  Field,
  inputClassName,
  selectClassName,
  textareaClassName,
} from '@/components/form-field.jsx'
import { PhotoCapture } from '@/components/photo-capture.jsx'
import { useApp } from '@/context/app-context.jsx'
import { categoryLabel } from '@/lib/i18n.js'
import { toToolInput, validateToolInput } from '@/lib/toolbox.js'

const EMPTY_VALUES = {
  name: '',
  brand: '',
  model: '',
  serialNumber: '',
  categoryId: '',
  description: '',
  photo: null,
  exists: true,
}

export function ToolForm({ initialValues, categories, submitLabel, onSubmit, onCancel, requireProof = false }) {
  const { t } = useApp()
  const [values, setValues] = useState(() => ({ ...EMPTY_VALUES, ...initialValues }))
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)

  function setField(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function fieldProps(field) {
    return {
      id: `tool-${field}`,
      value: values[field] ?? '',
      onChange: (event) => setField(field, event.target.value),
    }
  }

  function errorProps(field) {
    return errors[field]
      ? { 'aria-invalid': true, 'aria-describedby': `tool-${field}-error` }
      : {}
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
    if (Object.keys(nextErrors).length > 0) return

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
      <div className={requireProof
        ? 'rounded-xl border border-border bg-muted/20 p-4 sm:p-5'
        : 'flex flex-col gap-2'}>
        <span className="text-sm font-medium">{t('form.photo')}</span>
        <div className={requireProof ? 'mt-3' : undefined}>
          <PhotoCapture value={values.photo} onChange={(photo) => setField('photo', photo)} />
        </div>
        {!requireProof && <p className="text-xs text-muted-foreground">{t('form.photoHelp')}</p>}
        {errors.photo && <p role="alert" className="text-xs text-destructive">{t(errors.photo)}</p>}
      </div>

      {requireProof && (
        <div className="rounded-xl border border-border bg-card p-4">
          <label htmlFor="tool-exists" className="flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              id="tool-exists"
              type="checkbox"
              checked={values.exists}
              onChange={(event) => setField('exists', event.target.checked)}
              aria-invalid={Boolean(errors.exists)}
              className="size-4 accent-primary"
            />
            {t('form.exists')}
          </label>
          {errors.exists && <p role="alert" className="mt-1 text-xs text-destructive">{t(errors.exists)}</p>}
        </div>
      )}

      {!requireProof && <div className="grid gap-5 md:grid-cols-2">
        <Field id="tool-name" label={t('form.name')} error={errorText('name')}>
          <input
            {...fieldProps('name')}
            {...errorProps('name')}
            type="text"
            autoComplete="off"
            placeholder={t('form.namePlaceholder')}
            className={inputClassName}
          />
        </Field>

        {!requireProof && <>
          <Field id="tool-brand" label={t('form.brand')}>
            <input {...fieldProps('brand')} type="text" autoComplete="off" className={inputClassName} />
          </Field>

          <Field id="tool-model" label={t('form.model')}>
            <input {...fieldProps('model')} type="text" autoComplete="off" className={inputClassName} />
          </Field>
        </>}

        {!requireProof && (
          <Field id="tool-serialNumber" label={t('form.serial')}>
            <input
              {...fieldProps('serialNumber')}
              type="text"
              autoComplete="off"
              className={inputClassName}
            />
          </Field>
        )}

        <Field id="tool-categoryId" label={t('form.category')} error={errorText('categoryId')}>
          <select {...fieldProps('categoryId')} {...errorProps('categoryId')} className={selectClassName}>
            <option value="">{t('form.select')}</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {categoryLabel(category, t)}
              </option>
            ))}
          </select>
        </Field>

        {!requireProof && (
          <Field id="tool-description" label={t('form.description')} className="md:col-span-2">
            <textarea {...fieldProps('description')} rows={4} className={textareaClassName} />
          </Field>
        )}
      </div>}

      {saveError && (
        <p role="alert" className="text-sm text-destructive">
          {saveError}
        </p>
      )}

      <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-5">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            {t('common.cancel')}
          </Button>
        )}
        <Button type="submit" disabled={saving}>
          {saving ? t('common.saving') : submitLabel}
        </Button>
      </div>
    </form>
  )
}
