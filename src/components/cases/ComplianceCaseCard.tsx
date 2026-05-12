import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ComplianceCase, UserRole } from '../../types'
import { formatDate } from '../../utils/format'
import { buttonStyles } from '../ui/Button'
import { StatusPill } from '../ui/StatusPill'

type ComplianceCaseCardProps = {
  complianceCase: ComplianceCase
  role: UserRole
}

const ctaLabelByRole: Record<UserRole, string> = {
  owner: 'Open case',
  contractor: 'Open case',
  insurance: 'Open case',
}

export function ComplianceCaseCard({
  complianceCase,
  role,
}: ComplianceCaseCardProps) {
  const missingEvidence = complianceCase.evidenceRequired.filter(
    (requirement) =>
      !complianceCase.evidenceSubmitted.some(
        (submission) => submission.requirement === requirement,
      ),
  )

  const ctaLabel =
    role === complianceCase.nextActionRole
      ? role === 'owner'
        ? 'Submit proof'
        : role === 'insurance'
          ? 'Review case'
          : 'Take action'
      : ctaLabelByRole[role]

  const severityAccent =
    complianceCase.severity === 'critical'
      ? 'bg-rose-600'
      : complianceCase.severity === 'high'
        ? 'bg-orange-500'
        : complianceCase.severity === 'medium'
          ? 'bg-amber-400'
          : 'bg-emerald-500'

  return (
    <article className="relative overflow-hidden rounded-[26px] border border-stone-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-[0_16px_38px_rgba(15,23,42,0.08)]">
      <div className={`absolute inset-y-0 left-0 w-1.5 ${severityAccent}`} />
      <div className="space-y-4 pl-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{complianceCase.id}</p>
            <h3 className="mt-2 text-lg font-semibold leading-6 text-slate-950">
              {complianceCase.title}
            </h3>
            <p className="mt-1 text-sm text-slate-500">{complianceCase.propertyName}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusPill status={complianceCase.severity} />
            <StatusPill status={complianceCase.currentState} />
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_0.75fr_0.95fr_auto] lg:items-start">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <CardDetail label="Responsible Party" value={complianceCase.responsibleParty} />
            <CardDetail label="Current Owner" value={complianceCase.assignedOrganization} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Next Action</p>
            <p className="mt-2 text-sm font-medium leading-6 text-slate-900">
              {complianceCase.nextAction}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <CardDetail label="Due" value={formatDate(complianceCase.dueDate)} />
            <CardDetail label="Days Open" value={`${complianceCase.daysOpen}`} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Evidence Missing</p>
            <p className="mt-2 text-sm font-semibold text-slate-950">
              {missingEvidence.length === 0
                ? 'None'
                : `${missingEvidence.length} item${missingEvidence.length === 1 ? '' : 's'}`}
            </p>
            {missingEvidence.length > 0 ? (
              <p className="mt-1 text-sm text-slate-500">
                {missingEvidence.slice(0, 2).join(', ')}
                {missingEvidence.length > 2 ? '...' : ''}
              </p>
            ) : (
              <p className="mt-1 text-sm text-slate-500">Submitted and ready to review.</p>
            )}
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="max-w-[180px] text-sm text-slate-500 lg:text-right">
              {complianceCase.propertyAddress}
            </p>
            <Link
              to={`/cases/${complianceCase.id}`}
              className={buttonStyles({ variant: 'secondary', size: 'sm' })}
            >
              {ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

function CardDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 font-medium text-slate-900">{value}</p>
    </div>
  )
}
