import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ToolImage } from '@/components/tool-image.jsx'
import { useApp } from '@/app-state/app-state.jsx'
import { categoryLabel, displayToolName, formatDateOnly } from '@/helpers/translations.js'

export function ToolList({ tools, categories, layout = 'list' }) {
  const { t, language } = useApp()

  return (
    <ul className={layout === 'grid' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'divide-y divide-border/80 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm shadow-slate-950/[0.035]'}>
      {tools.map((tool) => {
        const category = categories.find((item) => item.id === tool.categoryId)
        const details = [tool.brand, tool.model].filter(Boolean).join(' ')

        return (
          <li key={tool.id} className={layout === 'grid' ? 'min-w-0' : undefined}>
            {layout === 'grid' ? (
              <Link
                to={`/tools/${tool.code}`}
                className="interactive-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm shadow-slate-950/[0.035] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <ToolImage
                  photo={tool.photo}
                  alt=""
                  size="large"
                  className="rounded-none border-0 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="flex min-w-0 flex-1 items-start justify-between gap-3 p-4 sm:p-5">
                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold tracking-tight transition-colors group-hover:text-primary">{displayToolName(tool, language)}</p>
                    <p className="mt-1 truncate text-xs text-muted-foreground tabular-nums">
                      {tool.code}{details && ` · ${details}`}
                    </p>
                    {category && (
                      <span className="mt-3 inline-flex max-w-full truncate rounded-full bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary">
                        {categoryLabel(category, t)}
                      </span>
                    )}
                    {tool.calibrationValidUntil && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        {t('calibration.validUntil')}: {formatDateOnly(language, tool.calibrationValidUntil)}
                      </p>
                    )}
                  </div>
                  <ChevronRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
                </div>
              </Link>
            ) : (
              <Link
                to={`/tools/${tool.code}`}
                className="group flex items-center gap-4 px-4 py-4 transition-colors outline-none hover:bg-muted/70 focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50 sm:px-5"
              >
                <ToolImage photo={tool.photo} alt="" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold transition-colors group-hover:text-primary">{displayToolName(tool, language)}</p>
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
            )}
          </li>
        )
      })}
    </ul>
  )
}
