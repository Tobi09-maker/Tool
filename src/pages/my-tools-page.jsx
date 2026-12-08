import { Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/empty-state.jsx'
import { PageHeader } from '@/components/page-header.jsx'
import { ToolList } from '@/components/tool-list.jsx'
import { buttonVariants } from '@/components/ui/button.jsx'
import { useApp } from '@/context/app-context.jsx'
import { useToolbox } from '@/hooks/use-toolbox.js'

export function MyToolsPage() {
  const { t } = useApp()
  const { store } = useToolbox()
  const tools = store.tools.filter((tool) => tool.registeredById === store.currentUserId)

  return (
    <>
      <PageHeader title={t('myTools.title')} description={t('myTools.description', { count: tools.length })} />
      {tools.length === 0 ? (
        <EmptyState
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
