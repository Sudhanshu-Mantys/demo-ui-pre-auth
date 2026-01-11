"use client"

import { Badge } from "@/components/ui/badge"
import { ISSUE_CONFIG } from "@/lib/claim-config"
import type { ClaimIssue } from "@/app/claims/types"

export function IssueBadges({
  issues,
  maxVisible = 3,
}: {
  issues: ClaimIssue[]
  maxVisible?: number
}) {
  if (issues.length === 0) {
    return <span className="text-sm text-muted-foreground">No issues</span>
  }

  const visible = issues.slice(0, maxVisible)
  const remaining = issues.length - maxVisible

  return (
    <div className="flex flex-wrap gap-1">
      {visible.map((issue, index) => {
        const config = ISSUE_CONFIG[issue.type]
        return (
          <Badge key={index} className={config.color} variant="outline">
            {config.label}
          </Badge>
        )
      })}
      {remaining > 0 && (
        <Badge variant="secondary">+{remaining} more</Badge>
      )}
    </div>
  )
}
