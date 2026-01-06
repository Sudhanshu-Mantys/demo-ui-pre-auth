"use client"

import * as React from "react"
import { IconAlertCircle, IconCheck, IconX, IconArrowUp } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

interface Issue {
  id: string
  category: string
  severity: string
  status: string
  visitId: string
  patientName: string
  description: string
  affectedCPT: string | null
  affectedICD: string | null
  recommendedAction: string
  createdDate: string
  resolvedDate?: string
}

const severityColors: Record<string, string> = {
  Critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  High: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  Low: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
}

const statusColors: Record<string, string> = {
  Open: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  Resolved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
}

export function IssuesAlerts({ data }: { data: Issue[] }) {
  const [categoryFilter, setCategoryFilter] = React.useState<string>("all")
  const [severityFilter, setSeverityFilter] = React.useState<string>("all")
  const [statusFilter, setStatusFilter] = React.useState<string>("all")

  const filteredData = React.useMemo(() => {
    return data.filter((issue) => {
      if (categoryFilter !== "all" && issue.category !== categoryFilter) return false
      if (severityFilter !== "all" && issue.severity !== severityFilter) return false
      if (statusFilter !== "all" && issue.status !== statusFilter) return false
      return true
    })
  }, [data, categoryFilter, severityFilter, statusFilter])

  const categories = React.useMemo(() => {
    return Array.from(new Set(data.map((issue) => issue.category)))
  }, [data])

  const groupedByCategory = React.useMemo(() => {
    const grouped: Record<string, Issue[]> = {}
    filteredData.forEach((issue) => {
      if (!grouped[issue.category]) {
        grouped[issue.category] = []
      }
      grouped[issue.category].push(issue)
    })
    return grouped
  }, [filteredData])

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Issues & Alerts Center</CardTitle>
          <CardDescription>
            Proactive alerts to help reduce denials before submission
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Open">Open</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Issues by Category */}
          <div className="space-y-6">
            {Object.entries(groupedByCategory).map(([category, issues]) => (
              <div key={category} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{category}</h3>
                  <Badge variant="outline">{issues.length} issues</Badge>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {issues.map((issue) => (
                    <Card key={issue.id} className="border-l-4 border-l-orange-500">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-base">{issue.visitId}</CardTitle>
                            <CardDescription className="mt-1">
                              {issue.patientName}
                            </CardDescription>
                          </div>
                          <div className="flex flex-col gap-1 items-end">
                            <Badge className={severityColors[issue.severity] || ""}>
                              {issue.severity}
                            </Badge>
                            <Badge className={statusColors[issue.status] || ""}>
                              {issue.status}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <div className="text-sm font-medium mb-1">Description</div>
                          <div className="text-sm text-muted-foreground">
                            {issue.description}
                          </div>
                        </div>
                        {(issue.affectedCPT || issue.affectedICD) && (
                          <div className="flex gap-4 text-sm">
                            {issue.affectedCPT && (
                              <div>
                                <span className="text-muted-foreground">CPT: </span>
                                <span className="font-mono">{issue.affectedCPT}</span>
                              </div>
                            )}
                            {issue.affectedICD && (
                              <div>
                                <span className="text-muted-foreground">ICD: </span>
                                <span className="font-mono">{issue.affectedICD}</span>
                              </div>
                            )}
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-medium mb-1">Recommended Action</div>
                          <div className="text-sm text-muted-foreground">
                            {issue.recommendedAction}
                          </div>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-muted-foreground">
                            Created: {new Date(issue.createdDate).toLocaleDateString()}
                            {issue.resolvedDate && (
                              <> | Resolved: {new Date(issue.resolvedDate).toLocaleDateString()}</>
                            )}
                          </div>
                          <div className="flex gap-2">
                            {issue.status === "Open" && (
                              <>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    console.log("Fix issue", issue.id)
                                  }}
                                >
                                  <IconCheck className="size-4 mr-1" />
                                  Fix
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    console.log("Dismiss issue", issue.id)
                                  }}
                                >
                                  <IconX className="size-4 mr-1" />
                                  Dismiss
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    console.log("Escalate issue", issue.id)
                                  }}
                                >
                                  <IconArrowUp className="size-4 mr-1" />
                                  Escalate
                                </Button>
                              </>
                            )}
                            {issue.status === "Resolved" && (
                              <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400">
                                <IconCheck className="size-3 mr-1" />
                                Resolved
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-12">
              <IconAlertCircle className="size-12 text-muted-foreground mx-auto mb-4" />
              <div className="text-lg font-medium mb-2">No issues found</div>
              <div className="text-sm text-muted-foreground">
                All issues are resolved or no issues match your filters.
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}


