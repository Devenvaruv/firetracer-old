import { ArrowRight, ClipboardCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Inspection } from '../../types'
import { formatDateTime } from '../../utils/format'
import { buttonStyles } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'
import { StatusPill } from '../ui/StatusPill'

type InspectionHistoryProps = {
  inspections: Inspection[]
}

export function InspectionHistory({ inspections }: InspectionHistoryProps) {
  if (inspections.length === 0) {
    return (
      <EmptyState
        title="No inspections available"
        description="Inspection history will populate as reports are scheduled and submitted."
      />
    )
  }

  return (
    <div className="space-y-4">
      {inspections.map((inspection) => (
        <article
          key={inspection.id}
          className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-950">{inspection.type}</h4>
                <p className="mt-1 text-sm text-slate-500">{inspection.codeReference}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusPill status={inspection.priority} />
              <StatusPill status={inspection.status} />
            </div>
          </div>
          <div className="mt-4 grid gap-4 text-sm text-slate-500 md:grid-cols-2 xl:grid-cols-4">
            <Detail label="Scheduled" value={formatDateTime(inspection.scheduledDate)} />
            <Detail
              label="Completed"
              value={inspection.completedDate ? formatDateTime(inspection.completedDate) : 'Pending'}
            />
            <Detail label="Checklist items" value={`${inspection.checklist.length} total`} />
            <Detail label="Field notes" value={inspection.notes} />
          </div>
          {inspection.status === 'in_progress' ? (
            <div className="mt-4">
              <Link
                to={`/inspection/${inspection.id}`}
                className={buttonStyles({ variant: 'secondary', size: 'sm' })}
              >
                Resume inspection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ) : null}
        </article>
      ))}
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-900">{value}</p>
    </div>
  )
}
