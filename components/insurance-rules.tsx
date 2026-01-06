"use client"

import * as React from "react"
import { IconSearch } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"

interface TPAData {
  name: string
  code: string
  preAuthRules: Array<{
    rule: string
    appliesTo: string
    exceptions: string[]
  }>
  specialtyExceptions: Array<{
    specialty: string
    exception: string
    cptCodes: string[]
  }>
  requiredDocuments: string[]
  commonDenialReasons: string[]
  strictCptGroups: Array<{
    group: string
    cptCodes: string[]
    requirements: string
  }>
}

interface InsuranceData {
  tpas: TPAData[]
}

export function InsuranceRules({ data }: { data: InsuranceData }) {
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredTPAs = React.useMemo(() => {
    if (!searchQuery) return data.tpas
    const query = searchQuery.toLowerCase()
    return data.tpas.filter(
      (tpa) =>
        tpa.name.toLowerCase().includes(query) ||
        tpa.code.toLowerCase().includes(query) ||
        tpa.preAuthRules.some((rule) => rule.rule.toLowerCase().includes(query)) ||
        tpa.specialtyExceptions.some((exc) =>
          exc.specialty.toLowerCase().includes(query)
        )
    )
  }, [data.tpas, searchQuery])

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Insurance / Network Rules Library</CardTitle>
          <CardDescription>
            Reference center for TPA-specific pre-authorization rules and requirements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search */}
          <div className="relative">
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search by TPA name, code, or rule..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* TPA List */}
          <div className="space-y-4">
            {filteredTPAs.map((tpa) => (
              <Card key={tpa.code}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{tpa.name}</CardTitle>
                      <CardDescription>Code: {tpa.code}</CardDescription>
                    </div>
                    <Badge variant="outline">{tpa.preAuthRules.length} Rules</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" className="w-full">
                    <AccordionItem value="pre-auth-rules">
                      <AccordionTrigger>Pre-Authorization Rules</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4">
                          {tpa.preAuthRules.map((rule, idx) => (
                            <div key={idx} className="p-4 rounded-lg border space-y-2">
                              <div className="font-medium">{rule.rule}</div>
                              <div className="text-sm text-muted-foreground">
                                <span className="font-medium">Applies to: </span>
                                {rule.appliesTo}
                              </div>
                              {rule.exceptions.length > 0 && (
                                <div className="text-sm">
                                  <span className="font-medium text-green-600 dark:text-green-400">
                                    Exceptions:{" "}
                                  </span>
                                  {rule.exceptions.join(", ")}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="specialty-exceptions">
                      <AccordionTrigger>Specialty-Based Exceptions</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3">
                          {tpa.specialtyExceptions.map((exception, idx) => (
                            <div key={idx} className="p-3 rounded-lg border">
                              <div className="font-medium mb-1">{exception.specialty}</div>
                              <div className="text-sm text-muted-foreground mb-2">
                                {exception.exception}
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {exception.cptCodes.map((code) => (
                                  <Badge key={code} variant="outline" className="font-mono">
                                    {code}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="required-documents">
                      <AccordionTrigger>Required Documents</AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2">
                          {tpa.requiredDocuments.map((doc, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-muted-foreground">•</span>
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="denial-reasons">
                      <AccordionTrigger>Common Denial Reasons</AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2">
                          {tpa.commonDenialReasons.map((reason, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-red-600 dark:text-red-400">•</span>
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="strict-cpt-groups">
                      <AccordionTrigger>CPT Groups with Stricter Policies</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4">
                          {tpa.strictCptGroups.map((group, idx) => (
                            <div key={idx} className="p-4 rounded-lg border border-orange-200 dark:border-orange-900">
                              <div className="font-medium mb-2">{group.group}</div>
                              <div className="flex flex-wrap gap-2 mb-2">
                                {group.cptCodes.map((code) => (
                                  <Badge
                                    key={code}
                                    variant="outline"
                                    className="font-mono bg-orange-50 dark:bg-orange-950"
                                  >
                                    {code}
                                  </Badge>
                                ))}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                <span className="font-medium">Requirements: </span>
                                {group.requirements}
                              </div>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTPAs.length === 0 && (
            <div className="text-center py-12">
              <IconSearch className="size-12 text-muted-foreground mx-auto mb-4" />
              <div className="text-lg font-medium mb-2">No TPAs found</div>
              <div className="text-sm text-muted-foreground">
                Try adjusting your search query.
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}


