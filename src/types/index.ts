export type UserRole = 'owner' | 'contractor' | 'insurance'

export type PropertyStatus =
  | 'compliant'
  | 'attention_required'
  | 'high_risk'
  | 'inspection_due'

export type DeficiencyStatus =
  | 'open'
  | 'in_progress'
  | 'completed'
  | 'verified'
  | 'overdue'

export type Severity = 'low' | 'medium' | 'high' | 'critical'

export type InspectionStatus =
  | 'scheduled'
  | 'in_progress'
  | 'completed'
  | 'overdue'

export type InsuranceRequestStatus =
  | 'pending'
  | 'submitted'
  | 'reviewed'
  | 'overdue'

export type ChecklistStatus = 'pass' | 'fail' | 'not_checked'

export type DocumentType =
  | 'inspection_report'
  | 'repair_invoice'
  | 'photo_evidence'
  | 'insurance_request'
  | 'ahj_letter'
  | 'maintenance_record'
  | 'service_certificate'

export type TimelineEventType =
  | 'inspection'
  | 'finding'
  | 'notification'
  | 'evidence'
  | 'review'
  | 'verification'
  | 'request'

export interface Company {
  id: string
  name: string
  type: UserRole
}

export interface User {
  id: string
  name: string
  title: string
  role: UserRole
  companyId: string
  email: string
}

export interface ChecklistItem {
  id: string
  label: string
  status: ChecklistStatus
}

export interface Property {
  id: string
  name: string
  address: string
  city: string
  state: string
  buildingType: string
  squareFootage: number
  ownerCompanyId: string
  contractorCompanyId: string
  insuranceCompanyId: string
  status: PropertyStatus
  complianceScore: number
  lastInspectionDate: string
  nextInspectionDate: string
  openDeficiencyCount: number
  overdueActionCount: number
  pendingRequestCount: number
}

export interface Inspection {
  id: string
  propertyId: string
  type: string
  codeReference: string
  scheduledDate: string
  completedDate?: string
  status: InspectionStatus
  priority: 'routine' | 'priority' | 'urgent'
  assignedContractorUserId: string
  contractorCompanyId: string
  checklist: ChecklistItem[]
  notes: string
}

export interface Deficiency {
  id: string
  propertyId: string
  inspectionId?: string
  title: string
  description: string
  severity: Severity
  status: DeficiencyStatus
  recommendedAction: string
  responsibleParty: string
  dueDate: string
  createdDate: string
  updatedDate: string
  codeReference: string
  evidenceRequired: string
}

export interface DocumentRecord {
  id: string
  propertyId: string
  inspectionId?: string
  relatedDeficiencyId?: string
  name: string
  type: DocumentType
  uploadedAt: string
  uploadedBy: string
  status?: 'new' | 'reviewed'
  summary: string
}

export interface TimelineEvent {
  id: string
  propertyId: string
  timestamp: string
  actor: string
  actorRole: UserRole
  title: string
  description: string
  eventType: TimelineEventType
}

export interface InsuranceRequest {
  id: string
  propertyId: string
  requestedByUserId: string
  requestTitle: string
  description: string
  status: InsuranceRequestStatus
  dueDate: string
  relatedDocumentType: DocumentType
  createdDate: string
}

export type ComplianceCaseWorkflowStage =
  | 'inspection_completed'
  | 'deficiency_found'
  | 'owner_notified'
  | 'correction_pending'
  | 'evidence_submitted'
  | 'insurance_review'
  | 'closed'

export type ComplianceCaseStateLabel =
  | 'Inspection Completed'
  | 'Deficiency Found'
  | 'Owner Notified'
  | 'Owner Action Required'
  | 'Correction Pending'
  | 'Contractor Verification Needed'
  | 'Evidence Submitted'
  | 'Insurance Review'
  | 'Closed'

export type InsuranceVisibility = 'shared_with_insurer' | 'internal_only'

export type ComplianceCaseTimelineEventType =
  | 'inspection'
  | 'case_created'
  | 'finding'
  | 'notification'
  | 'owner_action'
  | 'evidence'
  | 'review'
  | 'closure'

export interface EvidenceSubmission {
  id: string
  requirement: string
  fileName: string
  uploadedAt: string
  uploadedBy: string
  uploadedByRole: UserRole
  summary: string
}

export interface ComplianceCaseTimelineEvent {
  id: string
  caseId: string
  timestamp: string
  actor: string
  actorRole: UserRole
  title: string
  description: string
  type: ComplianceCaseTimelineEventType
}

export interface ComplianceCase {
  id: string
  title: string
  severity: Severity
  propertyId: string
  propertyName: string
  propertyAddress: string
  ownerCompanyId: string
  contractorCompanyId: string
  insuranceCompanyId: string
  inspectionType: string
  createdBy: string
  assignedOrganization: string
  responsibleParty: string
  workflowStage: ComplianceCaseWorkflowStage
  currentState: ComplianceCaseStateLabel
  dueDate: string
  codeReference: string
  insuranceVisibility: InsuranceVisibility
  evidenceRequired: string[]
  evidenceSubmitted: EvidenceSubmission[]
  daysOpen: number
  nextAction: string
  nextActionRole?: UserRole
  createdDate: string
  updatedDate: string
  timeline: ComplianceCaseTimelineEvent[]
}

export interface InspectionAssignment {
  id: string
  contractorCompanyId: string
  propertyName: string
  propertyAddress: string
  inspectionType: string
  scheduledAt: string
  status: 'scheduled' | 'completed' | 'case_created'
  note: string
  relatedCaseId?: string
}
