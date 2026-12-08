import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { useApp } from '@/context/app-context.jsx'

export function ConfirmButton({ label, confirmLabel, hint, onConfirm, disabled = false }) {
  const { t } = useApp()
  const [confirming, setConfirming] = useState(false)

  if (!confirming) {
    return (
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="text-destructive"
        disabled={disabled}
        onClick={() => setConfirming(true)}
      >
        {label}
      </Button>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
      <Button type="button" variant="destructive" size="sm" onClick={onConfirm}>
        {confirmLabel}
      </Button>
      <Button type="button" variant="outline" size="sm" onClick={() => setConfirming(false)}>
        {t('common.cancel')}
      </Button>
    </div>
  )
}
