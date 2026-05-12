import { cn } from '../../utils/cn'
import { formatStatusLabel } from '../../utils/format'

type StatusPillProps = {
  status: string
  className?: string
}

const toneByStatus: Record<string, string> = {
  compliant: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  attention_required: 'bg-amber-50 text-amber-800 ring-amber-200',
  inspection_due: 'bg-sky-50 text-sky-700 ring-sky-200',
  high_risk: 'bg-rose-50 text-rose-700 ring-rose-200',
  inspection_completed: 'bg-slate-100 text-slate-700 ring-slate-200',
  case_created: 'bg-slate-100 text-slate-700 ring-slate-200',
  deficiency_found: 'bg-rose-50 text-rose-700 ring-rose-200',
  owner_notified: 'bg-amber-50 text-amber-800 ring-amber-200',
  owner_action_required: 'bg-rose-50 text-rose-700 ring-rose-200',
  correction_pending: 'bg-amber-50 text-amber-800 ring-amber-200',
  contractor_verification_needed: 'bg-orange-50 text-orange-700 ring-orange-200',
  evidence_submitted: 'bg-sky-50 text-sky-700 ring-sky-200',
  insurance_review: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
  closed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  on_track: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  shared_with_insurer: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
  internal_only: 'bg-slate-100 text-slate-700 ring-slate-200',
  open: 'bg-rose-50 text-rose-700 ring-rose-200',
  in_progress: 'bg-amber-50 text-amber-800 ring-amber-200',
  completed: 'bg-sky-50 text-sky-700 ring-sky-200',
  verified: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  overdue: 'bg-rose-100 text-rose-700 ring-rose-300',
  scheduled: 'bg-slate-100 text-slate-700 ring-slate-200',
  pending: 'bg-amber-50 text-amber-800 ring-amber-200',
  submitted: 'bg-sky-50 text-sky-700 ring-sky-200',
  reviewed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  low: 'bg-slate-100 text-slate-700 ring-slate-200',
  medium: 'bg-amber-50 text-amber-800 ring-amber-200',
  high: 'bg-orange-50 text-orange-700 ring-orange-200',
  critical: 'bg-rose-50 text-rose-700 ring-rose-200',
  routine: 'bg-slate-100 text-slate-700 ring-slate-200',
  priority: 'bg-amber-50 text-amber-800 ring-amber-200',
  urgent: 'bg-rose-50 text-rose-700 ring-rose-200',
}

export function StatusPill({ status, className }: StatusPillProps) {
  const normalizedStatus = status.toLowerCase().replace(/\s+/g, '_')

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset',
        toneByStatus[normalizedStatus] ?? 'bg-slate-100 text-slate-700 ring-slate-200',
        className,
      )}
    >
      {formatStatusLabel(normalizedStatus)}
    </span>
  )
}
