import type { ComplianceCase, UserRole } from '../../types'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

type RoleActionPanelProps = {
  role: UserRole
  complianceCase: ComplianceCase
  pendingAction: string | null
  onAction: (actionId: string) => void
}

export function RoleActionPanel({
  role,
  complianceCase,
  pendingAction,
  onAction,
}: RoleActionPanelProps) {
  const contractorButtons = [
    {
      id: 'create_case',
      label: 'Create Compliance Case',
      enabled: complianceCase.workflowStage === 'inspection_completed',
    },
    {
      id: 'submit_finding',
      label: 'Submit Inspection Finding',
      enabled: complianceCase.workflowStage === 'deficiency_found',
    },
    {
      id: 'notify_owner',
      label: 'Notify Owner',
      enabled: complianceCase.workflowStage === 'deficiency_found',
    },
  ]

  const ownerButtons = [
    {
      id: 'submit_proof',
      label: 'Submit Proof of Correction',
      enabled: ['owner_notified', 'correction_pending'].includes(complianceCase.workflowStage),
    },
    {
      id: 'mark_complete',
      label: 'Mark Corrective Action Complete',
      enabled: ['owner_notified', 'correction_pending'].includes(complianceCase.workflowStage),
    },
  ]

  const insuranceButtons = [
    {
      id: 'request_more_evidence',
      label: 'Request More Evidence',
      enabled: ['evidence_submitted', 'insurance_review'].includes(complianceCase.workflowStage),
    },
    {
      id: 'mark_reviewed',
      label: 'Mark Risk Reviewed',
      enabled: ['evidence_submitted', 'insurance_review'].includes(complianceCase.workflowStage),
    },
    {
      id: 'close_case',
      label: 'Close Case',
      enabled: ['evidence_submitted', 'insurance_review'].includes(complianceCase.workflowStage),
    },
  ]

  const config =
    role === 'contractor'
      ? {
          title: 'Contractor Action',
          description:
            'Document the finding, create the compliance case, and notify the owner.',
          buttons: contractorButtons,
        }
      : role === 'owner'
        ? {
            title: 'Owner Action Required',
            description:
              'Submit proof that the fire safety issue has been corrected before the due date.',
            buttons: ownerButtons,
          }
        : {
            title: 'Insurance Review',
            description:
              'Review submitted evidence and determine whether this risk can be closed.',
            buttons: insuranceButtons,
          }

  return (
    <Card
      title={config.title}
      description={config.description}
      className="xl:sticky xl:top-6"
    >
      <div className="rounded-[22px] border border-stone-200 bg-stone-50/80 p-4">
        <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Current owner</p>
        <p className="mt-2 text-sm font-semibold text-slate-950">{complianceCase.assignedOrganization}</p>
        <p className="mt-2 text-sm text-slate-600">{complianceCase.nextAction}</p>
      </div>

      <div className="mt-5 space-y-3">
        {config.buttons.map((button) => (
          <Button
            key={button.id}
            className="w-full justify-center"
            variant={button.id === 'close_case' ? 'danger' : 'primary'}
            disabled={!button.enabled || pendingAction !== null}
            onClick={() => onAction(button.id)}
          >
            {pendingAction === button.id ? 'Updating...' : button.label}
          </Button>
        ))}
      </div>
      {!config.buttons.some((button) => button.enabled) ? (
        <p className="mt-4 text-sm text-slate-500">
          No action is currently required from the {role} role on this case.
        </p>
      ) : null}
    </Card>
  )
}
