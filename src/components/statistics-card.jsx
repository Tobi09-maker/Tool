import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function StatisticsCard({ label, value, icon: Icon, to }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="interactive-card group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-5 shadow-sm shadow-slate-950/[0.035] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 text-sm font-medium text-muted-foreground">
        <span>{label}</span>
        <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-4 transition-transform group-hover:scale-110" aria-hidden="true" />
        </span>
      </div>
      <span className="mt-4 flex items-end justify-between">
        <span className="text-4xl font-semibold tracking-tight tabular-nums">{value}</span>
        <ChevronRight className="mb-1 size-4 translate-x-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" />
      </span>
    </Link>
  )
}
