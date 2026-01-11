"use client"

import * as React from "react"
import { IconSearch } from "@tabler/icons-react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
  type ColumnFiltersState,
} from "@tanstack/react-table"
import { useIsMobile } from "@/hooks/use-mobile"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import type { Claim, ClaimStatus } from "@/app/claims/types"
import { getUnifiedColumns } from "@/components/claims-worklist/columns"
import { BulkActionBar } from "@/components/claims-worklist/bulk-action-bar"

const STATUS_OPTIONS: { value: ClaimStatus; label: string }[] = [
  { value: "in_care", label: "In Care" },
  { value: "ready_for_submission", label: "Ready for Submission" },
  { value: "waiting_for_approval", label: "Waiting for Approval" },
  { value: "approved", label: "Approved" },
]

export function ClaimsWorklist({ data }: { data: Claim[] }) {
  const [statusFilter, setStatusFilter] = React.useState<ClaimStatus[]>([
    "in_care",
    "ready_for_submission",
    "waiting_for_approval",
    "approved",
  ])
  const [searchQuery, setSearchQuery] = React.useState("")
  const [rowSelection, setRowSelection] = React.useState({})
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const isMobile = useIsMobile()

  // Filter data by selected statuses
  const filteredData = React.useMemo(() => {
    let filtered = data.filter((claim) => statusFilter.includes(claim.status))

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (claim) =>
          claim.patientName.toLowerCase().includes(query) ||
          claim.claimNumber.toLowerCase().includes(query) ||
          claim.uhid.toLowerCase().includes(query) ||
          claim.emiratesId.includes(query) ||
          claim.mobile.includes(query)
      )
    }

    return filtered
  }, [data, statusFilter, searchQuery])

  // Status counts
  const statusCounts = React.useMemo(
    () => ({
      in_care: data.filter((c) => c.status === "in_care").length,
      ready_for_submission: data.filter((c) => c.status === "ready_for_submission")
        .length,
      waiting_for_approval: data.filter((c) => c.status === "waiting_for_approval")
        .length,
      approved: data.filter((c) => c.status === "approved").length,
    }),
    [data]
  )

  // Unified columns for all statuses
  const columns = React.useMemo(() => getUnifiedColumns(), [])

  // TanStack Table setup
  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      rowSelection,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  })

  // Handle status filter toggle
  const handleStatusToggle = (status: ClaimStatus) => {
    setStatusFilter((prev) => {
      if (prev.includes(status)) {
        // Don't allow deselecting all statuses
        if (prev.length === 1) return prev
        return prev.filter((s) => s !== status)
      } else {
        return [...prev, status]
      }
    })
  }

  // Handle select all statuses
  const handleSelectAllStatuses = () => {
    setStatusFilter(STATUS_OPTIONS.map((opt) => opt.value))
  }

  // Bulk action handlers
  const handleBulkSendForApproval = () => {
    const selectedClaims = table.getSelectedRowModel().rows.map((row) => row.original)
    console.log("Sending for approval:", selectedClaims)
    // In real implementation, would call API
    setRowSelection({})
  }

  const handleClearSelection = () => {
    setRowSelection({})
  }

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Claims Worklist</CardTitle>
          <CardDescription>
            Manage and process pre-authorization claims
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="relative flex-1">
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search by claim number, patient name, UHID, Emirates ID, or mobile..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Status Filters */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">Filter by Status</div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSelectAllStatuses}
                className="h-auto py-1 text-xs"
              >
                Select All
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((option) => {
                const isSelected = statusFilter.includes(option.value)
                const count = statusCounts[option.value]
                return (
                  <Button
                    key={option.value}
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleStatusToggle(option.value)}
                    className="gap-2"
                  >
                    {option.label}
                    <Badge
                      variant="secondary"
                      className={isSelected ? "bg-primary-foreground/20" : ""}
                    >
                      {count}
                    </Badge>
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Claims Table */}
          <ClaimsTable table={table} columns={columns} />
        </CardContent>
      </Card>

      {/* Bulk Action Bar (shown when rows selected) */}
      {Object.keys(rowSelection).length > 0 && (
        <BulkActionBar
          selectedCount={Object.keys(rowSelection).length}
          onSendForApproval={handleBulkSendForApproval}
          onClear={handleClearSelection}
        />
      )}
    </div>
  )
}

function ClaimsTable({
  table,
  columns,
}: {
  table: ReturnType<typeof useReactTable<Claim>>
  columns: ReturnType<typeof getColumnsForTab>
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No claims found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing {table.getRowModel().rows.length} of {table.getFilteredRowModel().rows.length} claims
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
