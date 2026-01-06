"use client"

import * as React from "react"
import { IconChevronDown, IconChevronRight } from "@tabler/icons-react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
} from "@tanstack/react-table"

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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface ServiceData {
  cptCode: string
  description: string
  preAuthRequired: boolean
  approvalProbability: number
  rejectionReasons: string[]
  recommendedFixes: string[]
  icdCompatibility: Array<{
    icd: string
    compatible: boolean
    notes: string
  }>
  patientDemographics: {
    ageRange: string
    gender: string
    affectsDecision: string
  }
  plansNetworks: Array<{
    insurance: string
    network: string
    requiresPreAuth: boolean
  }>
  emrNotes: string
  prescriptions: string[]
}

export function ServiceInsightsTable({ data }: { data: ServiceData[] }) {
  const [expandedRows, setExpandedRows] = React.useState<Record<string, boolean>>({})

  const columns: ColumnDef<ServiceData>[] = [
    {
      id: "expand",
      cell: ({ row }) => (
        <Button
          variant="ghost"
          size="icon"
          className="size-6"
          onClick={() => {
            const isExpanded = expandedRows[row.original.cptCode]
            setExpandedRows((prev) => ({
              ...prev,
              [row.original.cptCode]: !isExpanded,
            }))
          }}
        >
          {expandedRows[row.original.cptCode] ? (
            <IconChevronDown className="size-4" />
          ) : (
            <IconChevronRight className="size-4" />
          )}
        </Button>
      ),
    },
    {
      accessorKey: "cptCode",
      header: "CPT Code",
      cell: ({ row }) => (
        <div>
          <div className="font-mono font-semibold">{row.original.cptCode}</div>
          <div className="text-xs text-muted-foreground mt-1">
            {row.original.description}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "preAuthRequired",
      header: "Pre-Auth",
      cell: ({ row }) => (
        <Badge
          variant={row.original.preAuthRequired ? "default" : "secondary"}
          className={
            row.original.preAuthRequired
              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
              : ""
          }
        >
          {row.original.preAuthRequired ? "Required" : "Not Required"}
        </Badge>
      ),
    },
    {
      accessorKey: "approvalProbability",
      header: "Approval Probability",
      cell: ({ row }) => {
        const prob = row.original.approvalProbability
        return (
          <div className="flex items-center gap-3 min-w-[200px]">
            <div className="flex-1 bg-muted rounded-full h-3">
              <div
                className={`h-3 rounded-full ${
                  prob >= 80
                    ? "bg-green-500"
                    : prob >= 40
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${prob}%` }}
              />
            </div>
            <span className="text-sm font-medium w-12">{prob}%</span>
          </div>
        )
      },
    },
    {
      accessorKey: "rejectionReasons",
      header: "Top Rejection Reasons",
      cell: ({ row }) => (
        <ul className="text-sm space-y-1 max-w-md">
          {row.original.rejectionReasons.slice(0, 2).map((reason, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-muted-foreground">•</span>
              <span>{reason}</span>
            </li>
          ))}
          {row.original.rejectionReasons.length > 2 && (
            <li className="text-muted-foreground text-xs">
              +{row.original.rejectionReasons.length - 2} more
            </li>
          )}
        </ul>
      ),
    },
    {
      accessorKey: "recommendedFixes",
      header: "Recommended Fixes",
      cell: ({ row }) => (
        <ul className="text-sm space-y-1 max-w-md">
          {row.original.recommendedFixes.slice(0, 2).map((fix, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400">✓</span>
              <span>{fix}</span>
            </li>
          ))}
          {row.original.recommendedFixes.length > 2 && (
            <li className="text-muted-foreground text-xs">
              +{row.original.recommendedFixes.length - 2} more
            </li>
          )}
        </ul>
      ),
    },
  ]

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    state: {
      expanded: expandedRows,
    },
  })

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Service-Level Insights</CardTitle>
          <CardDescription>
            Detailed analysis of CPT codes with pre-authorization probabilities and recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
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
                {table.getRowModel().rows.map((row) => (
                  <React.Fragment key={row.id}>
                    <TableRow>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                    {expandedRows[row.original.cptCode] && (
                      <TableRow>
                        <TableCell colSpan={columns.length} className="bg-muted/50">
                          <ServiceDetails service={row.original} />
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ServiceDetails({ service }: { service: ServiceData }) {
  return (
    <div className="py-4 space-y-6">
      <Accordion type="multiple" className="w-full">
        <AccordionItem value="icd-compatibility">
          <AccordionTrigger>ICD → CPT Compatibility</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {service.icdCompatibility.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border">
                  <div className="font-mono text-sm">{item.icd}</div>
                  <div className="flex-1">
                    <Badge
                      variant={item.compatible ? "default" : "destructive"}
                      className={
                        item.compatible
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                          : ""
                      }
                    >
                      {item.compatible ? "Compatible" : "Incompatible"}
                    </Badge>
                    <div className="text-sm text-muted-foreground mt-1">{item.notes}</div>
                  </div>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="demographics">
          <AccordionTrigger>Patient Demographics</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <div>
                <span className="text-muted-foreground">Age Range: </span>
                <span className="font-medium">{service.patientDemographics.ageRange}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Gender: </span>
                <span className="font-medium">{service.patientDemographics.gender}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-2">
                {service.patientDemographics.affectsDecision}
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="plans-networks">
          <AccordionTrigger>Plans & Networks</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {service.plansNetworks.map((plan, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded border">
                  <div>
                    <div className="font-medium">{plan.insurance}</div>
                    <div className="text-sm text-muted-foreground">{plan.network}</div>
                  </div>
                  <Badge
                    variant={plan.requiresPreAuth ? "default" : "secondary"}
                    className={
                      plan.requiresPreAuth
                        ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                        : ""
                    }
                  >
                    {plan.requiresPreAuth ? "Pre-Auth Required" : "No Pre-Auth"}
                  </Badge>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="emr-notes">
          <AccordionTrigger>EMR Notes</AccordionTrigger>
          <AccordionContent>
            <div className="text-sm whitespace-pre-wrap p-3 rounded border bg-background">
              {service.emrNotes}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="prescriptions">
          <AccordionTrigger>Prescriptions Linked to CPT</AccordionTrigger>
          <AccordionContent>
            {service.prescriptions.length > 0 ? (
              <ul className="space-y-2">
                {service.prescriptions.map((prescription, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-muted-foreground">•</span>
                    <span>{prescription}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-sm text-muted-foreground">No prescriptions linked</div>
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="rejection-reasons">
          <AccordionTrigger>All Rejection Reasons</AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2">
              {service.rejectionReasons.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-red-600 dark:text-red-400">•</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="recommended-fixes">
          <AccordionTrigger>All Recommended Fixes</AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2">
              {service.recommendedFixes.map((fix, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400">✓</span>
                  <span>{fix}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}


