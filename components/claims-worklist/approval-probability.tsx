"use client"

import { Badge } from "@/components/ui/badge"
import { APPROVAL_PROBABILITY_COLORS } from "@/lib/claim-config"
import type { ApprovalProbability } from "@/app/claims/types"

export function ApprovalProbabilityDisplay({
  probability,
}: {
  probability: ApprovalProbability
}) {
  const percentage = probability.percentage
  const colorClass =
    percentage >= 80
      ? APPROVAL_PROBABILITY_COLORS.high
      : percentage >= 40
        ? APPROVAL_PROBABILITY_COLORS.medium
        : APPROVAL_PROBABILITY_COLORS.low

  return (
    <div className="flex flex-col gap-2">
      {/* Progress Bar with Percentage */}
      <div className="flex items-center gap-2">
        <div className="w-20 bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full ${colorClass}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-sm font-medium w-12">{percentage}%</span>
      </div>

      {/* Risk Factor Tags */}
      {probability.riskFactors.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {probability.riskFactors.slice(0, 2).map((factor, index) => (
            <Badge
              key={index}
              variant="outline"
              className={
                factor.impact === "high"
                  ? "text-red-700 border-red-300"
                  : factor.impact === "medium"
                    ? "text-yellow-700 border-yellow-300"
                    : "text-blue-700 border-blue-300"
              }
            >
              {factor.factor}
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
