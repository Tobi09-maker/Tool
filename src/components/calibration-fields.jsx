import { ChevronDown } from 'lucide-react'
import { Field, inputClassName } from '@/components/form-input.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function CalibrationFields({ values, fieldProps, errorProps, errorText, open, setOpen }) {
  const { t } = useApp()
  return (
    <details className="group rounded-2xl border border-border/80 bg-background/50 p-4 md:col-span-2" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="cursor-pointer list-none text-sm font-semibold marker:hidden">
        <span className="flex items-center justify-between gap-3">
          {t('calibration.formTitle')}
          <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
            {t('calibration.optional')}
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </span>
        </span>
      </summary>
      <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
        <Field id="tool-calibration-provider" label={t('calibration.provider')}>
          <input {...fieldProps('calibrationProvider')} type="text" className={inputClassName} />
        </Field>
        <Field id="tool-calibration-certificate" label={t('calibration.certificate')}>
          <input {...fieldProps('calibrationCertificateNumber')} type="text" className={inputClassName} />
        </Field>
        <Field id="tool-calibrated-at" label={t('calibration.date')}>
          <input {...fieldProps('calibratedAt')} type="date" className={inputClassName} />
        </Field>
        <Field id="tool-calibration-valid-until" label={t('calibration.validUntil')} error={errorText('calibrationValidUntil')}>
          <input {...fieldProps('calibrationValidUntil')} {...errorProps('calibrationValidUntil')} type="date" min={values.calibratedAt || undefined} className={inputClassName} />
        </Field>
      </div>
    </details>
  )
}
