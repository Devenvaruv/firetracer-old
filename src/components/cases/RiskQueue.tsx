import type { ComplianceCase, UserRole } from '../../types'
import { EmptyState } from '../ui/EmptyState'
import { ComplianceCaseCard } from './ComplianceCaseCard'

type RiskQueueProps = {
  cases: ComplianceCase[]
  role: UserRole
  emptyTitle: string
  emptyDescription: string
}

export function RiskQueue({
  cases,
  role,
  emptyTitle,
  emptyDescription,
}: RiskQueueProps) {
  if (cases.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <div>
      <div className="mb-4 hidden grid-cols-[1.2fr_1fr_0.75fr_0.95fr_auto] gap-4 px-4 pl-7 lg:grid">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Case</p>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Ownership</p>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Deadline</p>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Evidence</p>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 text-right">Action</p>
      </div>

      <div className="grid gap-3">
      {cases.map((complianceCase) => (
        <ComplianceCaseCard
          key={complianceCase.id}
          complianceCase={complianceCase}
          role={role}
        />
      ))}
      </div>
    </div>
  )
}
