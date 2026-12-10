import { AlertTriangle } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function ConfirmationButton({ label, confirmLabel, hint, onConfirm, disabled = false }) {
  const { t } = useApp()
  const [confirming, setConfirming] = useState(false)
  const dialogTitleId = useId()
  const cancelButtonRef = useRef(null)

  useEffect(() => {
    if (!confirming) return undefined
    cancelButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') setConfirming(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [confirming])

  async function handleConfirm() {
    await onConfirm()
    setConfirming(false)
  }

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
    <>
      <div
        className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-4 backdrop-blur-sm"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setConfirming(false)
        }}
      >
        <section
          role="alertdialog"
          aria-modal="true"
          aria-labelledby={dialogTitleId}
          className="w-full max-w-md rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-2xl shadow-slate-950/25 sm:p-6"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-destructive/10 text-destructive">
              <AlertTriangle className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 pt-0.5">
              <h2 id={dialogTitleId} className="text-lg font-semibold tracking-tight">
                {t('common.areYouSure')}
              </h2>
              {hint && <p className="mt-2 text-sm leading-6 text-muted-foreground">{hint}</p>}
            </div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button ref={cancelButtonRef} type="button" variant="outline" onClick={() => setConfirming(false)}>
              {t('common.cancel')}
            </Button>
            <Button type="button" variant="destructive" onClick={handleConfirm}>
              {confirmLabel}
            </Button>
          </div>
        </section>
      </div>
    </>
  )
}
