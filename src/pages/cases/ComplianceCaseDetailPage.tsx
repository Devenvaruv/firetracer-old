import { ArrowLeft } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CaseStateTracker } from '../../components/cases/CaseStateTracker'
import { EvidencePanel } from '../../components/cases/EvidencePanel'
import { LiabilityTimeline } from '../../components/cases/LiabilityTimeline'
import { ResponsibilityPanel } from '../../components/cases/ResponsibilityPanel'
import { RoleActionPanel } from '../../components/cases/RoleActionPanel'
import { PageHeader } from '../../components/layout/PageHeader'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { buttonStyles } from '../../components/ui/Button'
import { SectionTabs } from '../../components/ui/SectionTabs'
import { StatusPill } from '../../components/ui/StatusPill'
import { api } from '../../services/api'
import type { ComplianceCase, UserRole } from '../../types'
import { formatDate } from '../../utils/format'

type ComplianceCaseDetailPageProps = {
  role: UserRole
}

const queueRouteByRole: Record<UserRole, string> = {
  owner: '/owner/dashboard',
  contractor: '/contractor/dashboard',
  insurance: '/insurance/dashboard',
}

export function ComplianceCaseDetailPage({
  role,
}: ComplianceCaseDetailPageProps) {
  const { caseId } = useParams()
  const [complianceCase, setComplianceCase] = useState<ComplianceCase | null>(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState<string | null>(null)
  const [pendingAction, setPendingAction] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'summary' | 'evidence' | 'timeline'>('summary')

  const loadCase = async () => {
    if (!caseId) {
      setLoading(false)
      return
    }

    setLoading(true)
    const response = await api.getComplianceCaseById(caseId)
    setComplianceCase(response)
    setLoading(false)
  }

  useEffect(() => {
    setActiveTab('summary')
    void loadCase()
  }, [caseId])

  const missingEvidence = useMemo(
    () =>
      complianceCase
        ? complianceCase.evidenceRequired.filter(
            (requirement) =>
              !complianceCase.evidenceSubmitted.some(
                (submission) => submission.requirement === requirement,
              ),
          )
        : [],
    [complianceCase],
  )

  const handleAction = async (actionId: string) => {
    if (!caseId) {
      return
    }

    setPendingAction(actionId)

    try {
      const response =
        role === 'contractor'
          ? await api.performContractorCaseAction(
              caseId,
              actionId as 'create_case' | 'submit_finding' | 'notify_owner',
            )
          : role === 'owner'
            ? await api.performOwnerCaseAction(
                caseId,
                actionId as 'mark_complete' | 'submit_proof',
              )
            : await api.performInsuranceCaseAction(
                caseId,
                actionId as 'request_more_evidence' | 'mark_reviewed' | 'close_case',
              )

      setMessage(response.message)
      await loadCase()
    } finally {
      setPendingAction(null)
    }
  }

  if (!loading && !complianceCase) {
    return (
      <EmptyState
        title="Compliance case not found"
        description="The requested case is not available in the current demo dataset."
      />
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={complianceCase ? `Compliance Case / ${complianceCase.id}` : 'Compliance Case'}
        title={complianceCase?.title ?? 'Loading case'}
        description={
          complianceCase
            ? `${complianceCase.propertyName} / ${complianceCase.propertyAddress}`
            : 'Loading case record'
        }
        action={
          <Link
            to={queueRouteByRole[role]}
            className={buttonStyles({ variant: 'secondary', size: 'sm' })}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to queue
          </Link>
        }
      />

      {message ? (
        <div className="mb-6 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-700">
          {message}
        </div>
      ) : null}

      {complianceCase ? (
        <>
          <div className="surface-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{complianceCase.inspectionType}</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                  {complianceCase.id} / {complianceCase.title}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  {complianceCase.propertyName} / {complianceCase.propertyAddress}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusPill status={complianceCase.severity} />
                <StatusPill status={complianceCase.currentState} />
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              <MetricTile label="Current state" value={complianceCase.currentState} />
              <MetricTile label="Due date" value={formatDate(complianceCase.dueDate)} />
              <MetricTile label="Days open" value={`${complianceCase.daysOpen}`} />
              <MetricTile label="Code reference" value={complianceCase.codeReference} />
              <MetricTile label="Evidence missing" value={`${missingEvidence.length}`} />
            </div>
          </div>

          <div className="mt-6">
            <Card title="Case State" description="Track exactly where this risk sits in the workflow.">
              <CaseStateTracker workflowStage={complianceCase.workflowStage} />
            </Card>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
            <div className="space-y-6">
              <SectionTabs
                tabs={[
                  { id: 'summary', label: 'Case Summary' },
                  { id: 'evidence', label: 'Evidence', count: complianceCase.evidenceSubmitted.length },
                  { id: 'timeline', label: 'Audit Trail', count: complianceCase.timeline.length },
                ]}
                activeTab={activeTab}
                onChange={(tabId) => setActiveTab(tabId as 'summary' | 'evidence' | 'timeline')}
              />

              {activeTab === 'summary' ? (
                <Card title="Case Summary" description="What is open, who owns it, and what proof is still required.">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <SummaryRow label="Created by" value={complianceCase.createdBy} />
                    <SummaryRow label="Responsible party" value={complianceCase.responsibleParty} />
                    <SummaryRow label="Next action" value={complianceCase.nextAction} />
                    <SummaryRow label="Insurance visibility" value={complianceCase.insuranceVisibility === 'shared_with_insurer' ? 'Shared with insurer' : 'Internal only'} />
                    <SummaryRow label="Code reference" value={complianceCase.codeReference} />
                    <SummaryRow label="Required proof items" value={`${complianceCase.evidenceRequired.length}`} />
                  </div>

                  <div className="mt-6 rounded-[24px] border border-stone-200 bg-stone-50/80 p-5">
                    <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Evidence still missing</p>
                    {missingEvidence.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {missingEvidence.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-slate-700"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-slate-600">All required proof has been submitted.</p>
                    )}
                  </div>
                </Card>
              ) : null}

              {activeTab === 'evidence' ? (
                <EvidencePanel complianceCase={complianceCase} />
              ) : null}

              {activeTab === 'timeline' ? (
                <LiabilityTimeline events={complianceCase.timeline} />
              ) : null}
            </div>

            <div className="space-y-6">
              <ResponsibilityPanel complianceCase={complianceCase} />
              <RoleActionPanel
                role={role}
                complianceCase={complianceCase}
                pendingAction={pendingAction}
                onAction={handleAction}
              />
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}

function MetricTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-stone-200 bg-stone-50/80 p-4">
      <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-950">{value}</p>
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-stone-200 bg-stone-50/80 p-4">
      <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-slate-950">{value}</p>
    </div>
  )
}
