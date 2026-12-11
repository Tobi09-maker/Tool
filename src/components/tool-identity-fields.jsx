import { Field, inputClassName, textareaClassName } from '@/components/form-input.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function ToolIdentityFields({ fieldProps, errorProps, errorText }) {
  const { t } = useApp()
  return <>
    <div className="grid gap-4 md:col-span-2 sm:grid-cols-2">
      <Field id="tool-nameEn" label={t('form.nameEn')}>
        <input {...fieldProps('nameEn')} {...errorProps('name')} type="text" autoComplete="off" placeholder={t('form.nameEnPlaceholder')} className={inputClassName} />
      </Field>
      <Field id="tool-nameMn" label={t('form.nameMn')}>
        <input {...fieldProps('nameMn')} {...errorProps('name')} type="text" autoComplete="off" placeholder={t('form.nameMnPlaceholder')} className={inputClassName} />
      </Field>
      {errorText('name') && <p id="tool-name-error" role="alert" className="text-xs text-destructive sm:col-span-2">{errorText('name')}</p>}
    </div>
    <Field id="tool-brand" label={t('form.brand')}>
      <input {...fieldProps('brand')} type="text" autoComplete="off" className={inputClassName} />
    </Field>
    <Field id="tool-model" label={t('form.model')}>
      <input {...fieldProps('model')} type="text" autoComplete="off" className={inputClassName} />
    </Field>
    <Field id="tool-serialNumber" label={t('form.serial')}>
      <input {...fieldProps('serialNumber')} type="text" autoComplete="off" className={inputClassName} />
    </Field>
    <Field id="tool-description" label={t('form.description')} className="md:col-span-2">
      <textarea {...fieldProps('description')} rows={4} className={textareaClassName} />
    </Field>
  </>
}
