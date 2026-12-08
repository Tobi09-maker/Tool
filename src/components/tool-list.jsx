import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ToolThumbnail } from '@/components/tool-thumbnail.jsx'
import { useApp } from '@/context/app-context.jsx'
import { categoryLabel } from '@/lib/i18n.js'

export function ToolList({ tools, categories }) {
  const { t } = useApp()

  return (
    <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
      {tools.map((tool) => {
        const category = categories.find((item) => item.id === tool.categoryId)
        const details = [tool.brand, tool.model].filter(Boolean).join(' ')

        return (
          <li key={tool.id}>
            <Link
              to={`/tools/${tool.code}`}
              className="flex items-center gap-4 px-4 py-3 transition-colors outline-none hover:bg-muted focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
            >
              <ToolThumbnail photo={tool.photo} alt="" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{tool.name}</p>
                <p className="truncate text-xs text-muted-foreground tabular-nums">
                  {tool.code}
                  {details && ` · ${details}`}
                </p>
              </div>
              <div className="hidden w-44 shrink-0 text-sm md:block">
                <p className="truncate">{category ? categoryLabel(category, t) : '—'}</p>
              </div>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
