import { AlertTriangle, ArrowRight, Clock3, ShieldCheck } from 'lucide-react'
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

export function OwnerDashboard() {
  const [cases, setCases] = useState<ComplianceCase[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false

    const loadQueue = async () => {
      const queue = await api.getComplianceCasesForRole('owner')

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

  const ownerActionCases = useMemo(
    () => cases.filter((complianceCase) => complianceCase.nextActionRole === 'owner'),
    [cases],
  )

  const criticalCases = useMemo(
    () => cases.filter((complianceCase) => complianceCase.severity === 'critical'),
    [cases],
  )

  const focusCase =
    cases.find((complianceCase) => complianceCase.id === MAIN_DEMO_CASE_ID) ??
    ownerActionCases[0] ??
    cases[0]

  const insuranceReadyCases = useMemo(
    () =>
      cases.filter((complianceCase) =>
        ['evidence_submitted', 'insurance_review'].includes(complianceCase.workflowStage),
      ),
    [cases],
  )

  return (
    <div>
      <PageHeader
        eyebrow="Owner workspace"
        title="Action Required Queue"
        description={`You have ${cases.length} open fire safety obligations. ${criticalCases.length} critical ${criticalCases.length === 1 ? 'case requires' : 'cases require'} proof of correction.`}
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

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Open obligations"
          value={cases.length}
          helper="Unresolved compliance cases"
          icon={<ShieldCheck className="h-5 w-5" />}
        />
        <StatCard
          label="Proof required"
          value={ownerActionCases.length}
          helper="Cases waiting on owner evidence"
          icon={<AlertTriangle className="h-5 w-5" />}
          tone="danger"
        />
        <StatCard
          label="Routed forward"
          value={insuranceReadyCases.length}
          helper="Cases already moved to insurer review"
          icon={<Clock3 className="h-5 w-5" />}
          tone="warning"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card
          title="Open Risk Queue"
          description="The fastest way to see which cases still require proof from the owner."
        >
          {loading ? (
            <p className="text-sm text-slate-500">Loading owner queue...</p>
          ) : (
            <RiskQueue
              cases={cases}
              role="owner"
              emptyTitle="No open owner obligations"
              emptyDescription="Your portfolio has no unresolved compliance cases."
            />
          )}
        </Card>

        <div className="space-y-6">
          <Card title="Critical Case Requiring Proof" description="The queue item most likely to create immediate pressure.">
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
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Evidence missing</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {focusCase.evidenceRequired
                      .filter(
                        (requirement) =>
                          !focusCase.evidenceSubmitted.some(
                            (submission) => submission.requirement === requirement,
                          ),
                      )
                      .map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No critical case in queue.</p>
            )}
          </Card>

          <Card title="Already Routed Forward" description="Cases where owner proof is already in and the workflow moved on.">
            <div className="space-y-3">
              {insuranceReadyCases.map((complianceCase) => (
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
              {insuranceReadyCases.length === 0 ? (
                <p className="text-sm text-slate-500">No cases have moved beyond owner action yet.</p>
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
