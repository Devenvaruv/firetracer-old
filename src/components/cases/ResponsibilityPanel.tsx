import type { ComplianceCase } from '../../types'
import { formatDate } from '../../utils/format'
import { Card } from '../ui/Card'
import { StatusPill } from '../ui/StatusPill'

type ResponsibilityPanelProps = {
  complianceCase: ComplianceCase
}

export function ResponsibilityPanel({
  complianceCase,
}: ResponsibilityPanelProps) {
  const urgency = complianceCase.daysOpen >= 7 ? 'Urgent' : 'On Track'
  const dueTone = complianceCase.daysOpen >= 7 ? 'overdue' : complianceCase.currentState

  return (
    <Card title="Responsibility Panel" description="Who owns the next move and how visible the risk is.">
      <div className="grid gap-4 sm:grid-cols-2">
        <InfoRow label="Responsible party" value={complianceCase.responsibleParty} />
        <InfoRow label="Assigned organization" value={complianceCase.assignedOrganization} />
        <InfoRow label="Next action" value={complianceCase.nextAction} />
        <InfoRow label="Due date" value={formatDate(complianceCase.dueDate)} />
        <InfoRow
          label="Insurance visibility"
          value={
            complianceCase.insuranceVisibility === 'shared_with_insurer'
              ? 'Shared with insurer'
              : 'Internal only'
          }
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <StatusPill status={dueTone} />
        <StatusPill status={urgency} />
      </div>
    </Card>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-900">{value}</p>
    </div>
  )
}
