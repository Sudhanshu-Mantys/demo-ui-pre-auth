"use client"

import * as React from "react"
import { IconDownload } from "@tabler/icons-react"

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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

interface ExtractionData {
  visitId: string
  patientName: string
  extractionDate: string
  vitals: {
    bloodPressure: string
    heartRate: number
    temperature: string
    height: string
    weight: string
    bmi: number
    oxygenSaturation: string
    respiratoryRate: number
  }
  icdCodes: Array<{
    code: string
    description: string
    confidence: number
    source: string
  }>
  cptCodes: Array<{
    code: string
    description: string
    confidence: number
    source: string
  }>
  prescriptions: Array<{
    medication: string
    dosage: string
    frequency: string
    quantity: number
    instructions: string
    confidence: number
  }>
  clinicalNotes: string
  rawData: {
    emrSystem: string
    extractionMethod: string
    timestamp: string
    data: any
  }
}

export function ExtractionDebugger({ data }: { data: ExtractionData }) {
  const handleExport = () => {
    const jsonStr = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonStr], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `extraction-${data.visitId}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>EMR Extraction Debugger</CardTitle>
              <CardDescription>
                Visit: {data.visitId} | Patient: {data.patientName} | Extracted:{" "}
                {new Date(data.extractionDate).toLocaleString()}
              </CardDescription>
            </div>
            <Button onClick={handleExport} variant="outline">
              <IconDownload className="size-4 mr-2" />
              Export JSON
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="vitals" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="vitals">Vitals</TabsTrigger>
              <TabsTrigger value="icd">ICD Codes</TabsTrigger>
              <TabsTrigger value="cpt">CPT Codes</TabsTrigger>
              <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
              <TabsTrigger value="notes">Clinical Notes</TabsTrigger>
              <TabsTrigger value="raw">Raw Data</TabsTrigger>
            </TabsList>

            <TabsContent value="vitals" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Blood Pressure</div>
                      <div className="text-lg font-semibold">{data.vitals.bloodPressure}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Heart Rate</div>
                      <div className="text-lg font-semibold">{data.vitals.heartRate} bpm</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Temperature</div>
                      <div className="text-lg font-semibold">{data.vitals.temperature}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Oxygen Saturation</div>
                      <div className="text-lg font-semibold">{data.vitals.oxygenSaturation}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Height</div>
                      <div className="text-lg font-semibold">{data.vitals.height}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Weight</div>
                      <div className="text-lg font-semibold">{data.vitals.weight}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">BMI</div>
                      <div className="text-lg font-semibold">{data.vitals.bmi}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Respiratory Rate</div>
                      <div className="text-lg font-semibold">{data.vitals.respiratoryRate} /min</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="icd" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ICD Code</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Confidence</TableHead>
                        <TableHead>Source</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.icdCodes.map((icd, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-mono">{icd.code}</TableCell>
                          <TableCell>{icd.description}</TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {(icd.confidence * 100).toFixed(0)}%
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {icd.source}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="cpt" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>CPT Code</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Confidence</TableHead>
                        <TableHead>Source</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.cptCodes.map((cpt, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-mono">{cpt.code}</TableCell>
                          <TableCell>{cpt.description}</TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {(cpt.confidence * 100).toFixed(0)}%
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {cpt.source}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prescriptions" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Medication</TableHead>
                        <TableHead>Dosage</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Instructions</TableHead>
                        <TableHead>Confidence</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.prescriptions.map((prescription, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium">
                            {prescription.medication}
                          </TableCell>
                          <TableCell>{prescription.dosage}</TableCell>
                          <TableCell>{prescription.frequency}</TableCell>
                          <TableCell>{prescription.quantity}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {prescription.instructions}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {(prescription.confidence * 100).toFixed(0)}%
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notes" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="whitespace-pre-wrap text-sm p-4 rounded-lg border bg-muted/50">
                    {data.clinicalNotes}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="raw" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-muted-foreground">EMR System</div>
                        <div className="font-medium">{data.rawData.emrSystem}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Extraction Method</div>
                        <div className="font-medium">{data.rawData.extractionMethod}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Timestamp</div>
                        <div className="font-medium text-sm">
                          {new Date(data.rawData.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="rounded-lg border bg-muted/50 p-4">
                      <pre className="text-xs overflow-auto max-h-[600px]">
                        {JSON.stringify(data.rawData.data, null, 2)}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}


