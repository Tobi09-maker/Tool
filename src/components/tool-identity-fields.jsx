import { Field, inputClassName, textareaClassName } from '@/components/form-input.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function ToolIdentityFields({ fieldProps, errorProps, errorText }) {
  const { t } = useApp()
  return <>
    <Field id="tool-name" label={t('form.name')} error={errorText('name')}>
      <input {...fieldProps('name')} {...errorProps('name')} type="text" autoComplete="off" placeholder={t('form.namePlaceholder')} className={inputClassName} />
    </Field>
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
