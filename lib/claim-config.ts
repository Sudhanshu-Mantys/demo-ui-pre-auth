import type { IssueType, IssueSeverity } from "@/app/claims/types"

export const ISSUE_CONFIG: Record<
  IssueType,
  {
    label: string
    color: string
    severity: IssueSeverity
  }
> = {
  patient_signature_missing: {
    label: "Patient Signature Missing",
    color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    severity: "critical",
  },
  icd_codes_missing: {
    label: "ICD Codes Missing",
    color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    severity: "critical",
  },
  cpt_codes_missing: {
    label: "CPT Codes Missing",
    color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    severity: "critical",
  },
  insurance_verification_pending: {
    label: "Insurance Verification Pending",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    severity: "warning",
  },
  medical_records_incomplete: {
    label: "Medical Records Incomplete",
    color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    severity: "warning",
  },
  tpa_approval_pending: {
    label: "TPA Approval Pending",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    severity: "info",
  },
  invalid_insurance_card: {
    label: "Invalid Insurance Card",
    color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    severity: "critical",
  },
  prior_auth_expired: {
    label: "Prior Auth Expired",
    color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    severity: "warning",
  },
}

export const APPROVAL_PROBABILITY_COLORS = {
  high: "bg-green-500",  // 80-100%
  medium: "bg-yellow-500",  // 40-79%
  low: "bg-red-500",  // 0-39%
}
