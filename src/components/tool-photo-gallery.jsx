import { Wrench } from 'lucide-react'
import { useApp } from '@/app-state/app-state.jsx'

function PhotoCard({ title, photo, emptyLabel }) {
  return (
    <figure className="min-w-0">
      <figcaption className="mb-2 text-sm font-medium">{title}</figcaption>
      {photo ? (
        <img src={photo} alt={title} className="aspect-square w-full rounded-lg border border-border object-cover" />
      ) : (
        <div role="img" aria-label={emptyLabel} className="grid aspect-square w-full place-items-center rounded-lg border border-dashed border-border bg-muted text-muted-foreground">
          <Wrench className="size-8" aria-hidden="true" />
        </div>
      )}
    </figure>
  )
}

export function ToolPhotoGallery({ tool }) {
  const { t } = useApp()
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <div className={tool.confirmationPhoto ? 'grid grid-cols-2 gap-3 sm:gap-4' : 'grid'}>
        <PhotoCard title={t('toolDetails.mainPhoto')} photo={tool.photo} emptyLabel={t('toolDetails.photoEmpty')} />
        {tool.confirmationPhoto && <PhotoCard title={t('toolDetails.confirmationPhoto')} photo={tool.confirmationPhoto} />}
      </div>
    </section>
  )
}
