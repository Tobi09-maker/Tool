import { PhotoInput } from '@/components/photo-input.jsx'
import { useApp } from '@/app-state/app-state.jsx'

export function ToolPhotoSection({ photo, onChange, requireProof, error }) {
  const { t } = useApp()
  return (
    <div className={requireProof ? 'rounded-xl border border-border bg-muted/20 p-4 sm:p-5' : 'flex flex-col gap-2'}>
      <span className="text-sm font-medium">{t('form.photo')}</span>
      <div className={requireProof ? 'mt-3' : undefined}>
        <PhotoInput value={photo} onChange={onChange} />
      </div>
      {!requireProof && <p className="text-xs text-muted-foreground">{t('form.photoHelp')}</p>}
      {error && <p role="alert" className="text-xs text-destructive">{t(error)}</p>}
    </div>
  )
}
