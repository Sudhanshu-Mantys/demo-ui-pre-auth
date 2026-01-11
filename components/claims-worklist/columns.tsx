import type { ColumnDef } from "@tanstack/react-table"
import type { Claim, ClaimStatus } from "@/app/claims/types"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { IconSend } from "@tabler/icons-react"
import { IssueBadges } from "./issue-badges"
import { ApprovalProbabilityDisplay } from "./approval-probability"
import { ClaimDetailsDrawer } from "./claim-details-drawer"

// Status labels for display
const STATUS_LABELS: Record<ClaimStatus, { label: string; variant: string }> = {
  in_care: { label: "In Care", variant: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300" },
  ready_for_submission: { label: "Ready", variant: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" },
  waiting_for_approval: { label: "Pending", variant: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" },
  approved: { label: "Approved", variant: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300" },
}

// Base columns used across all tabs
const baseColumns: ColumnDef<Claim>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "claimNumber",
    header: "Claim Number",
    cell: ({ row }) => (
      <div className="font-mono text-sm">{row.original.claimNumber}</div>
    ),
  },
  {
    accessorKey: "patientName",
    header: "Patient",
    cell: ({ row }) => (
      <div>
        <div className="font-medium">{row.original.patientName}</div>
        <div className="text-xs text-muted-foreground">{row.original.uhid}</div>
      </div>
    ),
  },
  {
    accessorKey: "visitDate",
    header: "Visit Date",
    cell: ({ row }) => (
      <div className="text-sm">
        {new Date(row.original.visitDate).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </div>
    ),
  },
  {
    accessorKey: "insurance",
    header: "Insurance",
    cell: ({ row }) => <div className="text-sm">{row.original.insurance}</div>,
  },
  {
    accessorKey: "totalAmount",
    header: "Amount",
    cell: ({ row }) => (
      <div className="font-medium">
        {new Intl.NumberFormat("en-AE", {
          style: "currency",
          currency: "AED",
        }).format(row.original.totalAmount)}
      </div>
    ),
  },
]

// Tab-specific columns
export function getColumnsForTab(tab: ClaimStatus): ColumnDef<Claim>[] {
  const actionColumn: ColumnDef<Claim> = {
    id: "actions",
    cell: ({ row }) => <ClaimDetailsDrawer claim={row.original} />,
  }

  switch (tab) {
    case "in_care":
      return [
        ...baseColumns,
        {
          id: "issues",
          header: "Issues",
          cell: ({ row }) => <IssueBadges issues={row.original.issues} />,
        },
        actionColumn,
      ]

    case "ready_for_submission":
      return [
        ...baseColumns,
        {
          id: "approvalProbability",
          header: "Approval Probability",
          cell: ({ row }) =>
            row.original.approvalProbability ? (
              <ApprovalProbabilityDisplay
                probability={row.original.approvalProbability}
              />
            ) : (
              <span className="text-muted-foreground text-sm">N/A</span>
            ),
        },
        {
          id: "sendAction",
          header: "",
          cell: ({ row }) => (
            <Button
              size="sm"
              variant="default"
              onClick={() => {
                console.log("Sending for approval:", row.original.claimNumber)
              }}
            >
              <IconSend className="size-4 mr-2" />
              Send
            </Button>
          ),
        },
        actionColumn,
      ]

    case "waiting_for_approval":
      return [
        ...baseColumns,
        {
          accessorKey: "submissionDate",
          header: "Submitted On",
          cell: ({ row }) => (
            <div className="text-sm">
              {row.original.submissionDate
                ? new Date(row.original.submissionDate).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }
                  )
                : "N/A"}
            </div>
          ),
        },
        {
          id: "status",
          header: "Status",
          cell: () => (
            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
              Pending TPA Review
            </Badge>
          ),
        },
        actionColumn,
      ]

    case "approved":
      return [
        ...baseColumns,
        {
          accessorKey: "approvedAmount",
          header: "Approved Amount",
          cell: ({ row }) => (
            <div className="font-medium text-green-700">
              {row.original.approvedAmount
                ? new Intl.NumberFormat("en-AE", {
                    style: "currency",
                    currency: "AED",
                  }).format(row.original.approvedAmount)
                : "N/A"}
            </div>
          ),
        },
        {
          accessorKey: "approvalDate",
          header: "Approved On",
          cell: ({ row }) => (
            <div className="text-sm">
              {row.original.approvalDate
                ? new Date(row.original.approvalDate).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }
                  )
                : "N/A"}
            </div>
          ),
        },
        actionColumn,
      ]

    default:
      return [...baseColumns, actionColumn]
  }
}

// Unified columns for single-list view with status filters
export function getUnifiedColumns(): ColumnDef<Claim>[] {
  return [
    ...baseColumns,
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.status
        const statusInfo = STATUS_LABELS[status]
        return (
          <Badge className={statusInfo.variant}>
            {statusInfo.label}
          </Badge>
        )
      },
    },
    {
      id: "issues",
      header: "Issues",
      cell: ({ row }) => {
        // Only show issues for claims in "in_care" status
        if (row.original.status === "in_care" && row.original.issues.length > 0) {
          return <IssueBadges issues={row.original.issues} />
        }
        return <span className="text-muted-foreground text-sm">-</span>
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const claim = row.original

        // Show "Send" button for ready_for_submission status
        if (claim.status === "ready_for_submission") {
          return (
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="default"
                onClick={() => {
                  console.log("Sending for approval:", claim.claimNumber)
                }}
              >
                <IconSend className="size-4 mr-1" />
                Send
              </Button>
              <ClaimDetailsDrawer claim={claim} />
            </div>
          )
        }

        // For all other statuses, just show details
        return <ClaimDetailsDrawer claim={claim} />
      },
    },
  ]
}
