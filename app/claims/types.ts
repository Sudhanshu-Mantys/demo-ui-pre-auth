// Type definitions for Claims Worklist

export type ClaimStatus = "in_care" | "ready_for_submission" | "waiting_for_approval" | "approved"

export type IssueType =
  | "patient_signature_missing"
  | "icd_codes_missing"
  | "cpt_codes_missing"
  | "insurance_verification_pending"
  | "medical_records_incomplete"
  | "tpa_approval_pending"
  | "invalid_insurance_card"
  | "prior_auth_expired"

export type IssueSeverity = "critical" | "warning" | "info"

export interface ClaimIssue {
  type: IssueType
  severity: IssueSeverity
  message: string
}

export interface ApprovalProbability {
  percentage: number  // 0-100
  reasoning: string
  riskFactors: {
    factor: string
    impact: "high" | "medium" | "low"
  }[]
}

export interface ICDCode {
  code: string
  description: string
  isPrimary: boolean
}

export interface CPTCode {
  code: string
  description: string
  quantity: number
  amount: number
}

export interface RequiredDocument {
  name: string
  status: "uploaded" | "pending" | "missing"
  uploadedDate?: string
}

export interface Claim {
  id: string
  claimNumber: string
  visitId: string
  visitDate: string
  submissionDate?: string
  approvalDate?: string

  // Patient Info
  patientName: string
  emiratesId: string
  uhid: string
  mobile: string
  dateOfBirth: string

  // Insurance Info
  insurance: string
  tpaName: string
  policyNumber: string
  membershipId: string

  // Clinical Info
  department: string
  consultingDoctor: string
  diagnosis: string
  icdCodes: ICDCode[]
  cptCodes: CPTCode[]

  // Financial Info
  totalAmount: number
  approvedAmount?: number

  // Status & Issues
  status: ClaimStatus
  issues: ClaimIssue[]
  approvalProbability: ApprovalProbability | null

  // Documents
  requiredDocuments: RequiredDocument[]

  // Metadata
  createdAt: string
  updatedAt: string
  assignedTo?: string
  lastActionBy?: string
  notes?: string
}
