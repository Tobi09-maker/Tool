import { Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyMessage } from '@/components/empty-message.jsx'
import { ScreenHeading } from '@/components/screen-heading.jsx'
import { ToolList } from '@/components/tool-list.jsx'
import { buttonVariants } from '@/components/shared-controls/button.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { useToolData } from '@/hooks/use-tool-data.js'

export function MyToolsPage() {
  const { t } = useApp()
  const { store } = useToolData()
  const tools = store.tools.filter((tool) => tool.registeredById === store.currentUserId)

  return (
    <>
      <ScreenHeading title={t('myTools.title')} description={t('myTools.description', { count: tools.length })} />
      {tools.length === 0 ? (
        <EmptyMessage
          icon={Wrench}
          title={t('myTools.emptyTitle')}
          description={t('myTools.emptyDescription')}
          action={
            <Link to="/register" className={buttonVariants()}>
              {t('dashboard.registerTool')}
            </Link>
          }
        />
      ) : (
        <ToolList tools={tools} categories={store.categories} />
      )}
    </>
  )
}
