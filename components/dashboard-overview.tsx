"use client"

import * as React from "react"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { IconTrendingUp, IconTrendingDown, IconAlertCircle, IconCheck } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface DashboardData {
  metrics: {
    totalVisitsToday: number
    preAuthRequired: { count: number; percentage: number }
    highRiskServices: { count: number; percentage: number }
    fastApprovals: { count: number; percentage: number }
    pendingManualReview: number
    visitsWithMissingData: number
  }
  probabilityDistribution: Array<{ range: string; count: number }>
  topCPTs: Array<{ code: string; description: string; count: number; preAuthRequired: boolean }>
  icdCptConflicts: Array<{ icd: string; cpt: string; conflict: string }>
  turnaroundTime: Array<{ date: string; avgHours: number }>
}

export function DashboardOverview({ data }: { data: DashboardData }) {
  const probabilityChartConfig = {
    count: {
      label: "Count",
      color: "hsl(var(--chart-1))",
    },
  } satisfies ChartConfig

  const cptChartConfig = {
    count: {
      label: "Pre-Auth Required",
      color: "hsl(var(--chart-2))",
    },
  } satisfies ChartConfig

  const turnaroundChartConfig = {
    avgHours: {
      label: "Avg Hours",
      color: "hsl(var(--chart-3))",
    },
  } satisfies ChartConfig

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Total Visits Analyzed Today</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums">
              {data.metrics.totalVisitsToday}
            </CardTitle>
            <CardAction>
              <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400">
                <IconCheck className="size-3" />
                Active
              </Badge>
            </CardAction>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Pre-Auth Required</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums">
              {data.metrics.preAuthRequired.count}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                {data.metrics.preAuthRequired.percentage}%
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="text-sm text-muted-foreground">
            {data.metrics.preAuthRequired.count} of {data.metrics.totalVisitsToday} visits
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>High-Risk Services</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums text-orange-600 dark:text-orange-400">
              {data.metrics.highRiskServices.count}
            </CardTitle>
            <CardAction>
              <Badge variant="outline" className="bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-400">
                <IconAlertCircle className="size-3" />
                {data.metrics.highRiskServices.percentage}%
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="text-sm text-muted-foreground">
            Probability &lt; 40%
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Fast Approvals</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums text-green-600 dark:text-green-400">
              {data.metrics.fastApprovals.count}
            </CardTitle>
            <CardAction>
              <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400">
                <IconTrendingUp className="size-3" />
                {data.metrics.fastApprovals.percentage}%
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="text-sm text-muted-foreground">
            Probability &gt; 80%
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Pending Manual Review</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums text-yellow-600 dark:text-yellow-400">
              {data.metrics.pendingManualReview}
            </CardTitle>
            <CardAction>
              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400">
                Review Needed
              </Badge>
            </CardAction>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Visits With Missing Data</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums text-red-600 dark:text-red-400">
              {data.metrics.visitsWithMissingData}
            </CardTitle>
            <CardAction>
              <Badge variant="outline" className="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400">
                <IconAlertCircle className="size-3" />
                Action Required
              </Badge>
            </CardAction>
          </CardHeader>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 @5xl/main:grid-cols-2">
        {/* Service Probability Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Service Probability Distribution</CardTitle>
            <CardDescription>Distribution of approval probabilities</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={probabilityChartConfig} className="h-[300px]">
              <BarChart data={data.probabilityDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="var(--color-count)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Top CPTs Triggering Pre-Auth */}
        <Card>
          <CardHeader>
            <CardTitle>Top CPTs Triggering Pre-Auth</CardTitle>
            <CardDescription>Most common procedures requiring authorization</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={cptChartConfig} className="h-[300px]">
              <BarChart data={data.topCPTs} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="code" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--color-count)" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Turnaround Time Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Turnaround Time Over Time</CardTitle>
          <CardDescription>Average hours for pre-auth processing</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={turnaroundChartConfig} className="h-[300px]">
            <LineChart data={data.turnaroundTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(value) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              />
              <Line 
                type="monotone" 
                dataKey="avgHours" 
                stroke="var(--color-avgHours)" 
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* ICD-CPT Conflicts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Common ICD-CPT Conflicts</CardTitle>
          <CardDescription>Diagnosis and procedure code compatibility issues</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ICD Code</TableHead>
                <TableHead>CPT Code</TableHead>
                <TableHead>Conflict Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.icdCptConflicts.map((conflict, index) => (
                <TableRow key={index}>
                  <TableCell className="font-mono">{conflict.icd}</TableCell>
                  <TableCell className="font-mono">{conflict.cpt}</TableCell>
                  <TableCell>{conflict.conflict}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}


