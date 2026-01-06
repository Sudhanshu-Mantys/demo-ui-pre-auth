"use client"

import * as React from "react"
import { IconSearch, IconRefresh, IconChevronDown } from "@tabler/icons-react"
import {
  ColumnDef,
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
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Visit {
  id: string
  visitDate: string
  patientName: string
  emiratesId: string
  uhid: string
  mobile: string
  status: string
  preAuthProbability: number | null
  insurance: string
  department: string
  hasMissingData: boolean
}

const statusColors: Record<string, string> = {
  "Pre-auth Required": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  "Approved": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  "Needs Review": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  "Missing Data": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export function VisitLookup({ data }: { data: Visit[] }) {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState<string>("all")
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const isMobile = useIsMobile()

  const filteredData = React.useMemo(() => {
    let filtered = data

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (visit) =>
          visit.patientName.toLowerCase().includes(query) ||
          visit.emiratesId.includes(query) ||
          visit.uhid.toLowerCase().includes(query) ||
          visit.mobile.includes(query) ||
          visit.id.toLowerCase().includes(query)
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((visit) => visit.status === statusFilter)
    }

    return filtered
  }, [data, searchQuery, statusFilter])

  const columns: ColumnDef<Visit>[] = [
    {
      accessorKey: "id",
      header: "Visit ID",
      cell: ({ row }) => (
        <div className="font-mono text-sm">{row.original.id}</div>
      ),
    },
    {
      accessorKey: "visitDate",
      header: "Date",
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
      accessorKey: "insurance",
      header: "Insurance",
    },
    {
      accessorKey: "department",
      header: "Department",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Badge className={statusColors[row.original.status] || ""}>
          {row.original.status}
        </Badge>
      ),
    },
    {
      accessorKey: "preAuthProbability",
      header: "Probability",
      cell: ({ row }) => {
        const prob = row.original.preAuthProbability
        if (prob === null) return <span className="text-muted-foreground">N/A</span>
        return (
          <div className="flex items-center gap-2">
            <div className="w-16 bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  prob >= 80
                    ? "bg-green-500"
                    : prob >= 40
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${prob}%` }}
              />
            </div>
            <span className="text-sm font-medium w-10">{prob}%</span>
          </div>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // Re-run analysis
              console.log("Re-running analysis for", row.original.id)
            }}
          >
            <IconRefresh className="size-4" />
            {!isMobile && "Re-run"}
          </Button>
          <VisitDetailsDrawer visit={row.original} />
        </div>
      ),
    },
  ]

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    state: {
      sorting,
      columnFilters,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  })

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Visit Lookup</CardTitle>
          <CardDescription>
            Search visits by Emirates ID, UHID, mobile, name, or visit ID
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, Emirates ID, UHID, mobile, or visit ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Pre-auth Required">Pre-auth Required</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Needs Review">Needs Review</SelectItem>
                <SelectItem value="Missing Data">Missing Data</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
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
                      No visits found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing {table.getRowModel().rows.length} of {filteredData.length} visits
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
        </CardContent>
      </Card>
    </div>
  )
}

function VisitDetailsDrawer({ visit }: { visit: Visit }) {
  const isMobile = useIsMobile()

  return (
    <Drawer direction={isMobile ? "bottom" : "right"}>
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          Details
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Visit Details</DrawerTitle>
          <DrawerDescription>{visit.id}</DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 py-4 text-sm">
          <div className="grid gap-4">
            <div>
              <div className="text-muted-foreground">Patient Name</div>
              <div className="font-medium">{visit.patientName}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Emirates ID</div>
              <div className="font-mono">{visit.emiratesId}</div>
            </div>
            <div>
              <div className="text-muted-foreground">UHID</div>
              <div className="font-mono">{visit.uhid}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Mobile</div>
              <div>{visit.mobile}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Visit Date</div>
              <div>{new Date(visit.visitDate).toLocaleString()}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Department</div>
              <div>{visit.department}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Insurance</div>
              <div>{visit.insurance}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Status</div>
              <Badge className={statusColors[visit.status] || ""}>{visit.status}</Badge>
            </div>
            {visit.preAuthProbability !== null && (
              <div>
                <div className="text-muted-foreground">Pre-Auth Probability</div>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        visit.preAuthProbability >= 80
                          ? "bg-green-500"
                          : visit.preAuthProbability >= 40
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                      style={{ width: `${visit.preAuthProbability}%` }}
                    />
                  </div>
                  <span>{visit.preAuthProbability}%</span>
                </div>
              </div>
            )}
            {visit.hasMissingData && (
              <div>
                <Badge variant="destructive">Missing Data</Badge>
              </div>
            )}
          </div>
        </div>
        <DrawerFooter>
          <Button
            onClick={() => {
              console.log("Re-running analysis for", visit.id)
            }}
          >
            <IconRefresh className="size-4 mr-2" />
            Re-run Analysis
          </Button>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}


