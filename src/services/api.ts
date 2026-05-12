import { MAIN_DEMO_CASE_ID, mockComplianceCases } from '../data/mockComplianceCases'
import {
  mockCompanies,
  mockInspectionAssignments,
  mockProperties,
  mockRoleContext,
  mockUsers,
} from '../data/mockData'
import type {
  ComplianceCase,
  ComplianceCaseStateLabel,
  ComplianceCaseTimelineEvent,
  ComplianceCaseWorkflowStage,
  EvidenceSubmission,
  InspectionAssignment,
  UserRole,
} from '../types'
import { DEMO_TODAY, isPastDate } from '../utils/format'

type ContractorCaseAction =
  | 'create_case'
  | 'submit_finding'
  | 'notify_owner'

type OwnerCaseAction =
  | 'mark_complete'
  | 'submit_proof'

type InsuranceCaseAction =
  | 'request_more_evidence'
  | 'mark_reviewed'
  | 'close_case'

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms))

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value))

const severityWeight = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
} as const

let timelineCounter = 7000
let evidenceCounter = 8000

let companies = clone(mockCompanies)
let users = clone(mockUsers)
let properties = clone(mockProperties)
let cases = clone(mockComplianceCases)
let inspectionAssignments = clone(mockInspectionAssignments)

const nextId = (prefix: string, counter: 'timeline' | 'evidence') => {
  if (counter === 'timeline') {
    timelineCounter += 1
    return `${prefix}_${timelineCounter}`
  }

  evidenceCounter += 1
  return `${prefix}_${evidenceCounter}`
}

const compareCases = (left: ComplianceCase, right: ComplianceCase) => {
  const severityDifference = severityWeight[right.severity] - severityWeight[left.severity]

  if (severityDifference !== 0) {
    return severityDifference
  }

  const leftOverdue = isPastDate(left.dueDate) ? 1 : 0
  const rightOverdue = isPastDate(right.dueDate) ? 1 : 0

  if (leftOverdue !== rightOverdue) {
    return rightOverdue - leftOverdue
  }

  if (left.daysOpen !== right.daysOpen) {
    return right.daysOpen - left.daysOpen
  }

  return left.dueDate.localeCompare(right.dueDate)
}

const getRoleContextInternal = (role: UserRole) => {
  const context = mockRoleContext[role]
  const user = users.find((item) => item.id === context.userId) ?? null
  const company = companies.find((item) => item.id === context.companyId) ?? null
  return { user: clone(user), company: clone(company) }
}

const getCaseInternal = (caseId: string) => cases.find((item) => item.id === caseId)

const setCaseStage = ({
  complianceCase,
  workflowStage,
  currentState,
  assignedOrganization,
  nextAction,
  nextActionRole,
}: {
  complianceCase: ComplianceCase
  workflowStage: ComplianceCaseWorkflowStage
  currentState: ComplianceCaseStateLabel
  assignedOrganization: string
  nextAction: string
  nextActionRole?: UserRole
}) => {
  complianceCase.workflowStage = workflowStage
  complianceCase.currentState = currentState
  complianceCase.assignedOrganization = assignedOrganization
  complianceCase.nextAction = nextAction
  complianceCase.nextActionRole = nextActionRole
  complianceCase.updatedDate = DEMO_TODAY
}

const addCaseTimelineEvent = (
  complianceCase: ComplianceCase,
  event: Omit<ComplianceCaseTimelineEvent, 'id' | 'caseId'>,
) => {
  complianceCase.timeline.unshift({
    id: nextId('evt', 'timeline'),
    caseId: complianceCase.id,
    ...event,
  })
}

const updateInspectionAssignment = (
  caseId: string,
  changes: Partial<InspectionAssignment>,
) => {
  const assignment = inspectionAssignments.find((item) => item.relatedCaseId === caseId)

  if (assignment) {
    Object.assign(assignment, changes)
  }
}

const getMockEvidenceForCase = (caseId: string): EvidenceSubmission[] => {
  if (caseId === MAIN_DEMO_CASE_ID) {
    return [
      {
        id: nextId('evd', 'evidence'),
        requirement: 'Repair invoice',
        fileName: 'repair_invoice_mock.pdf',
        uploadedAt: '2026-05-11T14:05:00',
        uploadedBy: 'Golden Gate Property Group',
        uploadedByRole: 'owner',
        summary: 'Invoice showing the fire alarm service call and corrective work.',
      },
      {
        id: nextId('evd', 'evidence'),
        requirement: 'Technician photo',
        fileName: 'technician_photo_mock.jpg',
        uploadedAt: '2026-05-11T14:06:00',
        uploadedBy: 'Golden Gate Property Group',
        uploadedByRole: 'owner',
        summary: 'Technician photo showing the panel back in normal condition.',
      },
      {
        id: nextId('evd', 'evidence'),
        requirement: 'Service notes',
        fileName: 'service_notes_mock.pdf',
        uploadedAt: '2026-05-11T14:07:00',
        uploadedBy: 'Golden Gate Property Group',
        uploadedByRole: 'owner',
        summary: 'Service notes documenting the repair and reset procedure.',
      },
    ]
  }

  return [
    {
      id: nextId('evd', 'evidence'),
      requirement: 'Repair invoice',
      fileName: `${caseId.toLowerCase()}_repair_invoice_mock.pdf`,
      uploadedAt: `${DEMO_TODAY}T13:10:00`,
      uploadedBy: 'Golden Gate Property Group',
      uploadedByRole: 'owner',
      summary: 'Mock proof of correction uploaded through FireTrace.',
    },
    {
      id: nextId('evd', 'evidence'),
      requirement: 'Technician photo',
      fileName: `${caseId.toLowerCase()}_technician_photo_mock.jpg`,
      uploadedAt: `${DEMO_TODAY}T13:12:00`,
      uploadedBy: 'Golden Gate Property Group',
      uploadedByRole: 'owner',
      summary: 'Mock technician photo attached to the case record.',
    },
    {
      id: nextId('evd', 'evidence'),
      requirement: 'Service notes',
      fileName: `${caseId.toLowerCase()}_service_notes_mock.pdf`,
      uploadedAt: `${DEMO_TODAY}T13:13:00`,
      uploadedBy: 'Golden Gate Property Group',
      uploadedByRole: 'owner',
      summary: 'Mock service notes attached to the case record.',
    },
  ]
}

export const api = {
  async getRoleContext(role: UserRole) {
    await delay()
    return getRoleContextInternal(role)
  },

  async getCompanies() {
    await delay()
    return clone(companies)
  },

  async getUsers() {
    await delay()
    return clone(users)
  },

  async getProperties() {
    await delay()
    return clone(properties)
  },

  async getComplianceCases() {
    await delay()
    return clone([...cases].sort(compareCases))
  },

  async getComplianceCasesForRole(role: UserRole) {
    await delay()
    const context = getRoleContextInternal(role)
    const companyId = context.company?.id

    if (!companyId) {
      return []
    }

    const filteredCases = cases.filter((complianceCase) => {
      if (complianceCase.workflowStage === 'closed') {
        return false
      }

      if (role === 'owner') {
        return complianceCase.ownerCompanyId === companyId
      }

      if (role === 'contractor') {
        return complianceCase.contractorCompanyId === companyId
      }

      return (
        complianceCase.insuranceCompanyId === companyId &&
        complianceCase.insuranceVisibility === 'shared_with_insurer'
      )
    })

    return clone(filteredCases.sort(compareCases))
  },

  async getComplianceCaseById(caseId: string) {
    await delay()
    return clone(getCaseInternal(caseId) ?? null)
  },

  async getInspectionAssignmentsForContractor(contractorCompanyId: string) {
    await delay()
    return clone(
      inspectionAssignments
        .filter((assignment) => assignment.contractorCompanyId === contractorCompanyId)
        .sort((left, right) => left.scheduledAt.localeCompare(right.scheduledAt)),
    )
  },

  async performContractorCaseAction(caseId: string, action: ContractorCaseAction) {
    await delay()
    const complianceCase = getCaseInternal(caseId)

    if (!complianceCase) {
      throw new Error('Compliance case not found')
    }

    if (action === 'create_case') {
      setCaseStage({
        complianceCase,
        workflowStage: 'deficiency_found',
        currentState: 'Deficiency Found',
        assignedOrganization: 'ABC Fire Protection',
        nextAction: 'Contractor must submit the inspection finding',
        nextActionRole: 'contractor',
      })
      updateInspectionAssignment(caseId, { status: 'case_created' })
      addCaseTimelineEvent(complianceCase, {
        timestamp: '2026-05-11T11:36:00',
        actor: 'Carlos Ramirez',
        actorRole: 'contractor',
        title: 'Compliance case created',
        description: `${complianceCase.id} was created from the inspection finding and routed into the open risk queue.`,
        type: 'case_created',
      })

      return {
        data: clone(complianceCase),
        message: `${complianceCase.id} created and added to the open risk queue.`,
      }
    }

    if (action === 'submit_finding') {
      setCaseStage({
        complianceCase,
        workflowStage: 'deficiency_found',
        currentState: 'Deficiency Found',
        assignedOrganization: 'ABC Fire Protection',
        nextAction: 'Contractor must notify the owner',
        nextActionRole: 'contractor',
      })
      addCaseTimelineEvent(complianceCase, {
        timestamp: '2026-05-11T11:40:00',
        actor: 'Carlos Ramirez',
        actorRole: 'contractor',
        title: 'Inspection finding submitted',
        description: `Inspection finding submitted for ${complianceCase.title}.`,
        type: 'finding',
      })

      return {
        data: clone(complianceCase),
        message: 'Inspection finding submitted to the compliance case.',
      }
    }

    setCaseStage({
      complianceCase,
      workflowStage: 'correction_pending',
      currentState: 'Owner Action Required',
      assignedOrganization: 'Golden Gate Property Group',
      nextAction: 'Owner must submit proof of correction',
      nextActionRole: 'owner',
    })
    addCaseTimelineEvent(complianceCase, {
      timestamp: '2026-05-11T11:44:00',
      actor: 'FireTrace Workflow',
      actorRole: 'contractor',
      title: 'Owner notified',
      description: 'Owner notified and corrective action assigned through FireTrace.',
      type: 'notification',
    })

    return {
      data: clone(complianceCase),
      message: 'Owner notified and corrective action assigned.',
    }
  },

  async performOwnerCaseAction(caseId: string, action: OwnerCaseAction) {
    await delay()
    const complianceCase = getCaseInternal(caseId)

    if (!complianceCase) {
      throw new Error('Compliance case not found')
    }

    if (action === 'mark_complete') {
      setCaseStage({
        complianceCase,
        workflowStage: 'correction_pending',
        currentState: 'Correction Pending',
        assignedOrganization: 'Golden Gate Property Group',
        nextAction: 'Owner must upload proof of correction',
        nextActionRole: 'owner',
      })
      addCaseTimelineEvent(complianceCase, {
        timestamp: '2026-05-11T13:42:00',
        actor: 'Maya Chen',
        actorRole: 'owner',
        title: 'Corrective action marked complete',
        description: 'Owner marked the corrective work complete but still owes proof of correction.',
        type: 'owner_action',
      })

      return {
        data: clone(complianceCase),
        message: 'Corrective action marked complete. Proof of correction is still required.',
      }
    }

    if (complianceCase.evidenceSubmitted.length === 0) {
      complianceCase.evidenceSubmitted = getMockEvidenceForCase(caseId)
    }

    setCaseStage({
      complianceCase,
      workflowStage: 'evidence_submitted',
      currentState: 'Evidence Submitted',
      assignedOrganization: 'Harbor Mutual Insurance',
      nextAction: 'Insurance must review submitted evidence',
      nextActionRole: 'insurance',
    })
    addCaseTimelineEvent(complianceCase, {
      timestamp: '2026-05-11T14:05:00',
      actor: 'Maya Chen',
      actorRole: 'owner',
      title: 'Proof of correction submitted',
      description: 'Owner submitted proof of correction and routed the case to insurance review.',
      type: 'evidence',
    })

    return {
      data: clone(complianceCase),
      message: 'Proof of correction submitted. Insurance review is now required.',
    }
  },

  async performInsuranceCaseAction(caseId: string, action: InsuranceCaseAction) {
    await delay()
    const complianceCase = getCaseInternal(caseId)

    if (!complianceCase) {
      throw new Error('Compliance case not found')
    }

    if (action === 'request_more_evidence') {
      setCaseStage({
        complianceCase,
        workflowStage: 'correction_pending',
        currentState: 'Owner Action Required',
        assignedOrganization: 'Golden Gate Property Group',
        nextAction: 'Owner must submit additional proof of correction',
        nextActionRole: 'owner',
      })
      addCaseTimelineEvent(complianceCase, {
        timestamp: '2026-05-11T15:10:00',
        actor: 'Priya Shah',
        actorRole: 'insurance',
        title: 'Additional evidence requested',
        description: 'Insurance requested more evidence before the risk can be closed.',
        type: 'review',
      })

      return {
        data: clone(complianceCase),
        message: 'Additional evidence requested from the owner.',
      }
    }

    if (action === 'mark_reviewed') {
      setCaseStage({
        complianceCase,
        workflowStage: 'insurance_review',
        currentState: 'Insurance Review',
        assignedOrganization: 'Harbor Mutual Insurance',
        nextAction: 'Insurance can close the case or request more evidence',
        nextActionRole: 'insurance',
      })
      addCaseTimelineEvent(complianceCase, {
        timestamp: '2026-05-11T15:24:00',
        actor: 'Priya Shah',
        actorRole: 'insurance',
        title: 'Risk reviewed',
        description: 'Insurance reviewed the submitted evidence and is ready to close the case.',
        type: 'review',
      })

      return {
        data: clone(complianceCase),
        message: 'Risk reviewed. The case can now be closed.',
      }
    }

    setCaseStage({
      complianceCase,
      workflowStage: 'closed',
      currentState: 'Closed',
      assignedOrganization: 'Harbor Mutual Insurance',
      nextAction: 'No further action required',
      nextActionRole: undefined,
    })
    addCaseTimelineEvent(complianceCase, {
      timestamp: '2026-05-11T15:40:00',
      actor: 'Priya Shah',
      actorRole: 'insurance',
      title: 'Risk case closed',
      description: 'Insurance reviewed the submitted evidence and closed the compliance case.',
      type: 'closure',
    })

    return {
      data: clone(complianceCase),
      message: `${complianceCase.id} was closed with a full audit trail.`,
    }
  },
}
