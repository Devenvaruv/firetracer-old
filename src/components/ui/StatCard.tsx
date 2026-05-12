import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type StatCardProps = {
  label: string
  value: string | number
  helper?: string
  icon?: ReactNode
  tone?: 'default' | 'success' | 'warning' | 'danger'
}

const toneClasses: Record<NonNullable<StatCardProps['tone']>, string> = {
  default: 'bg-stone-100 text-slate-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-800',
  danger: 'bg-rose-100 text-rose-700',
}

export function StatCard({
  label,
  value,
  helper,
  icon,
  tone = 'default',
}: StatCardProps) {
  return (
    <article className="surface-card p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{value}</p>
          {helper ? <p className="mt-1 text-sm text-slate-500">{helper}</p> : null}
        </div>
        {icon ? (
          <div className={cn('rounded-2xl p-2.5', toneClasses[tone])}>
            {icon}
          </div>
        ) : null}
      </div>
    </article>
  )
}
