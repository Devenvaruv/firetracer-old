import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import type { Deficiency, UserRole } from '../../types'
import { formatDate } from '../../utils/format'
import { Button } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'
import { StatusPill } from '../ui/StatusPill'

type DeficiencyTableProps = {
  deficiencies: Deficiency[]
  role?: UserRole
  onMarkComplete?: (deficiencyId: string) => void
}

export function DeficiencyTable({
  deficiencies,
  role,
  onMarkComplete,
}: DeficiencyTableProps) {
  if (deficiencies.length === 0) {
    return (
      <EmptyState
        title="No deficiencies on record"
        description="This property currently has no open corrective actions."
        icon={<CheckCircle2 className="h-6 w-6" />}
      />
    )
  }

  return (
    <div className="space-y-4">
      {deficiencies.map((deficiency) => {
        const showOwnerAction =
          role === 'owner' &&
          onMarkComplete &&
          ['open', 'in_progress', 'overdue'].includes(deficiency.status)

        return (
          <article key={deficiency.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex max-w-3xl items-start gap-3">
                <div className="mt-1 rounded-xl bg-rose-50 p-2 text-rose-700">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-950">{deficiency.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{deficiency.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusPill status={deficiency.severity} />
                <StatusPill status={deficiency.status} />
              </div>
            </div>

            <div className="mt-4 grid gap-4 text-sm text-slate-500 md:grid-cols-2 xl:grid-cols-4">
              <Detail label="Due date" value={formatDate(deficiency.dueDate)} />
              <Detail label="Responsible party" value={deficiency.responsibleParty} />
              <Detail label="Code reference" value={deficiency.codeReference} />
              <Detail label="Evidence required" value={deficiency.evidenceRequired} />
            </div>

            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 md:flex-row md:items-center md:justify-between">
              <p className="text-sm leading-6 text-slate-600">
                <span className="font-semibold text-slate-900">Recommended action:</span>{' '}
                {deficiency.recommendedAction}
              </p>
              {showOwnerAction ? (
                <Button size="sm" onClick={() => onMarkComplete(deficiency.id)}>
                  Mark action complete
                </Button>
              ) : null}
            </div>
          </article>
        )
      })}
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-900">{value}</p>
    </div>
  )
}
