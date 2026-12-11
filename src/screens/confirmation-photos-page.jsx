import { Camera, Image as ImageIcon } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { EmptyMessage } from '@/components/empty-message.jsx'
import { BackButton } from '@/components/back-button.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'
import { displayToolName } from '@/helpers/translations.js'

export function ConfirmationPhotosPage() {
  const { t, language } = useApp()
  const { store } = useToolData()
  const currentUser = store.users.find((user) => user.id === store.currentUserId)
  if (currentUser?.role !== 'admin') return <Navigate to="/" replace />
  const tools = store.tools.filter((tool) => tool.confirmationPhoto)

  return (
    <>
      <ScreenHeading title={t('admin.confirmationPhotos')} description={t('admin.confirmationPhotosDescription')} actions={<BackButton to="/admin" />} />
      {tools.length === 0 ? (
        <EmptyMessage icon={ImageIcon} title={t('admin.noConfirmationPhotos')} description={t('admin.noConfirmationPhotosDescription')} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <Link key={tool.id} to={`/tools/${tool.code}`} className="interactive-card rounded-2xl border border-border bg-card p-4 shadow-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <p className="truncate text-sm font-semibold">{displayToolName(tool, language)}</p>
              <p className="mb-3 mt-1 text-xs text-muted-foreground">{tool.code}</p>
              <div className="grid grid-cols-2 gap-3">
                <Photo label={t('toolDetails.mainPhoto')} image={tool.photo} />
                <Photo label={t('toolDetails.confirmationPhoto')} image={tool.confirmationPhoto} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}

function Photo({ label, image }) {
  return (
    <figure className="min-w-0">
      <figcaption className="mb-1 truncate text-xs text-muted-foreground">{label}</figcaption>
      {image ? <img src={image} alt={label} className="aspect-square w-full rounded-lg object-cover" /> : (
        <div className="grid aspect-square place-items-center rounded-lg bg-muted text-muted-foreground"><Camera className="size-6" /></div>
      )}
    </figure>
  )
}
