import { AlertTriangle, ArrowRight, FileSearch, ShieldAlert, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MAIN_DEMO_CASE_ID } from '../../data/mockComplianceCases'
import { RiskQueue } from '../../components/cases/RiskQueue'
import { PageHeader } from '../../components/layout/PageHeader'
import { buttonStyles } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { StatCard } from '../../components/ui/StatCard'
import { StatusPill } from '../../components/ui/StatusPill'
import { api } from '../../services/api'
import type { ComplianceCase } from '../../types'
import { formatDate } from '../../utils/format'

export function InsuranceDashboard() {
  const [cases, setCases] = useState<ComplianceCase[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false

    const loadQueue = async () => {
      const queue = await api.getComplianceCasesForRole('insurance')

      if (!ignore) {
        setCases(queue)
        setLoading(false)
      }
    }

    void loadQueue()

    return () => {
      ignore = true
    }
  }, [])

  const criticalCases = useMemo(
    () => cases.filter((complianceCase) => complianceCase.severity === 'critical'),
    [cases],
  )

  const awaitingEvidence = useMemo(
    () =>
      cases.filter((complianceCase) =>
        ['Owner Action Required', 'Correction Pending'].includes(complianceCase.currentState),
      ),
    [cases],
  )

  const awaitingReview = useMemo(
    () =>
      cases.filter((complianceCase) =>
        ['evidence_submitted', 'insurance_review'].includes(complianceCase.workflowStage),
      ),
    [cases],
  )

  const overdueCases = useMemo(
    () =>
      cases.filter(
        (complianceCase) =>
          complianceCase.dueDate < '2026-05-11' &&
          complianceCase.workflowStage !== 'closed',
      ),
    [cases],
  )

  const focusCase =
    cases.find((complianceCase) => complianceCase.id === MAIN_DEMO_CASE_ID) ?? cases[0]

  return (
    <div>
      <PageHeader
        eyebrow="Insurance workspace"
        title="Insured Risk Queue"
        description={`See unresolved fire safety risk before it becomes a claim. ${criticalCases.length} critical case is visible in the queue.`}
        action={
          <Link
            to={`/cases/${MAIN_DEMO_CASE_ID}`}
            className={buttonStyles({ variant: 'primary', size: 'lg' })}
          >
            Open FT-1042
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard
          label="Open insured risks"
          value={cases.length}
          helper="Visible to Harbor Mutual"
          icon={<ShieldCheck className="h-5 w-5" />}
        />
        <StatCard
          label="Awaiting evidence"
          value={awaitingEvidence.length}
          helper="Cases still missing owner proof"
          icon={<ShieldAlert className="h-5 w-5" />}
          tone="danger"
        />
        <StatCard
          label="Awaiting review"
          value={awaitingReview.length}
          helper="Evidence is ready for insurance review"
          icon={<FileSearch className="h-5 w-5" />}
          tone="warning"
        />
        <StatCard
          label="Overdue corrections"
          value={overdueCases.length}
          helper="Deadlines already missed"
          icon={<AlertTriangle className="h-5 w-5" />}
          tone="danger"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card
          title="Open Risk Queue"
          description="Insurer-visible cases ordered by severity, deadline pressure, and review readiness."
        >
          {loading ? (
            <p className="text-sm text-slate-500">Loading insured risk queue...</p>
          ) : (
            <RiskQueue
              cases={cases}
              role="insurance"
              emptyTitle="No insured risks in queue"
              emptyDescription="All insurer-visible compliance cases are resolved."
            />
          )}
        </Card>

        <div className="space-y-6">
          <Card title="Critical Exposure" description="The case most likely to demand underwriter attention right now.">
            {focusCase ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">{focusCase.id}</p>
                    <p className="mt-1 text-sm text-slate-500">{focusCase.propertyName}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusPill status={focusCase.severity} />
                    <StatusPill status={focusCase.currentState} />
                  </div>
                </div>
                <p className="text-sm leading-6 text-slate-600">{focusCase.nextAction}</p>
                <div className="grid gap-3 text-sm sm:grid-cols-2">
                  <InfoRow label="Responsible party" value={focusCase.responsibleParty} />
                  <InfoRow label="Due date" value={formatDate(focusCase.dueDate)} />
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No critical exposure in queue.</p>
            )}
          </Card>

          <Card title="Ready For Insurance Review" description="Evidence is already in. These cases are waiting on insurer judgment.">
            <div className="space-y-3">
              {awaitingReview.map((complianceCase) => (
                <div key={complianceCase.id} className="rounded-[22px] border border-stone-200 bg-stone-50/80 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{complianceCase.id}</p>
                      <p className="mt-1 text-sm text-slate-500">{complianceCase.title}</p>
                    </div>
                    <StatusPill status={complianceCase.currentState} />
                  </div>
                </div>
              ))}
              {awaitingReview.length === 0 ? (
                <p className="text-sm text-slate-500">No cases are ready for insurer review.</p>
              ) : null}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-900">{value}</p>
    </div>
  )
}
