import { ArrowRight, ClipboardCheck, ShieldAlert, ShieldCheck, Wrench } from 'lucide-react'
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
import type { ComplianceCase, InspectionAssignment } from '../../types'
import { DEMO_TODAY, formatDateTime, isSameDay } from '../../utils/format'

export function ContractorDashboard() {
  const [cases, setCases] = useState<ComplianceCase[]>([])
  const [assignments, setAssignments] = useState<InspectionAssignment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false

    const loadQueue = async () => {
      const context = await api.getRoleContext('contractor')

      if (!context.company) {
        return
      }

      const [queue, fieldAssignments] = await Promise.all([
        api.getComplianceCasesForRole('contractor'),
        api.getInspectionAssignmentsForContractor(context.company.id),
      ])

      if (!ignore) {
        setCases(queue)
        setAssignments(fieldAssignments)
        setLoading(false)
      }
    }

    void loadQueue()

    return () => {
      ignore = true
    }
  }, [])

  const todaysAssignments = useMemo(
    () =>
      assignments.filter((assignment) => isSameDay(assignment.scheduledAt, DEMO_TODAY)),
    [assignments],
  )

  const ownerQueuedCases = useMemo(
    () => cases.filter((complianceCase) => complianceCase.nextActionRole === 'owner'),
    [cases],
  )

  const contractorActionCases = useMemo(
    () =>
      cases.filter(
        (complianceCase) =>
          complianceCase.nextActionRole === 'contractor' ||
          complianceCase.currentState === 'Contractor Verification Needed',
      ),
    [cases],
  )

  return (
    <div>
      <PageHeader
        eyebrow="Contractor workspace"
        title="Inspection Findings Queue"
        description="Findings are documented, routed, and timestamped before they turn into liability."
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
          label="Today's inspections"
          value={todaysAssignments.length}
          helper="Field work on the schedule"
          icon={<ClipboardCheck className="h-5 w-5" />}
        />
        <StatCard
          label="Cases created"
          value={assignments.filter((assignment) => assignment.status === 'case_created').length}
          helper="Already routed into FireTrace"
          icon={<ShieldCheck className="h-5 w-5" />}
        />
        <StatCard
          label="Waiting on owner"
          value={ownerQueuedCases.length}
          helper="Findings protected by owner notification"
          icon={<ShieldAlert className="h-5 w-5" />}
          tone="danger"
        />
        <StatCard
          label="Contractor follow-up"
          value={contractorActionCases.length}
          helper="Needs contractor action or verification"
          icon={<Wrench className="h-5 w-5" />}
          tone="warning"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card
          title="Open Risk Queue"
          description="Cases sorted by urgency, with the next contractor touchpoint visible in each row."
        >
          {loading ? (
            <p className="text-sm text-slate-500">Loading contractor queue...</p>
          ) : (
            <RiskQueue
              cases={cases}
              role="contractor"
              emptyTitle="No contractor cases in queue"
              emptyDescription="There are no inspection findings waiting on contractor workflow."
            />
          )}
        </Card>

        <div className="space-y-6">
          <Card title="Today's Inspections" description="Field work that already created or may still create a case.">
            <div className="space-y-3">
              {todaysAssignments.map((assignment) => (
                <div key={assignment.id} className="rounded-[22px] border border-stone-200 bg-stone-50/80 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{assignment.propertyName}</p>
                      <p className="mt-1 text-sm text-slate-500">{assignment.inspectionType}</p>
                    </div>
                    <StatusPill status={assignment.status} />
                  </div>
                  <p className="mt-3 text-sm text-slate-500">{formatDateTime(assignment.scheduledAt)}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{assignment.note}</p>
                </div>
              ))}
              {todaysAssignments.length === 0 ? (
                <p className="text-sm text-slate-500">No inspections scheduled for the demo date.</p>
              ) : null}
            </div>
          </Card>

          <Card title="Why This Protects The Contractor">
            <div className="grid gap-3">
              <ProtectionPoint
                title="Logged immediately"
                body="The inspection finding becomes a timestamped case as soon as it leaves the field."
              />
              <ProtectionPoint
                title="Assigned clearly"
                body="Owner responsibility and due date are visible in the same queue."
              />
              <ProtectionPoint
                title="Preserved in the audit trail"
                body="Every notification, upload, and review remains attached to the case record."
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ProtectionPoint({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[22px] border border-stone-200 bg-stone-50/80 p-4">
      <p className="text-sm font-semibold text-slate-950">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  )
}
