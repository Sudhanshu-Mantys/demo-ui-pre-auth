"use client"

import { Button } from "@/components/ui/button"
import { IconSend, IconX } from "@tabler/icons-react"

export function BulkActionBar({
  selectedCount,
  onSendForApproval,
  onClear,
}: {
  selectedCount: number
  onSendForApproval: () => void
  onClear: () => void
}) {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-primary text-primary-foreground rounded-lg shadow-lg px-4 py-3 flex items-center gap-4">
        <span className="text-sm font-medium">
          {selectedCount} claim{selectedCount !== 1 ? "s" : ""} selected
        </span>
        <Button size="sm" variant="secondary" onClick={onSendForApproval}>
          <IconSend className="size-4 mr-2" />
          Send for Approval
        </Button>
        <Button size="sm" variant="ghost" onClick={onClear}>
          <IconX className="size-4" />
        </Button>
      </div>
    </div>
  )
}
