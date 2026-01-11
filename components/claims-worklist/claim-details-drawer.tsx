"use client"

import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
import { Separator } from "@/components/ui/separator"
import type { Claim } from "@/app/claims/types"
import { IssueBadges } from "./issue-badges"
import { ApprovalProbabilityDisplay } from "./approval-probability"

export function ClaimDetailsDrawer({ claim }: { claim: Claim }) {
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
          <DrawerTitle>Claim Details</DrawerTitle>
          <DrawerDescription>{claim.claimNumber}</DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 py-4 text-sm">
          {/* Patient Information */}
          <div>
            <h3 className="font-semibold mb-2">Patient Information</h3>
            <div className="grid gap-3">
              <div>
                <div className="text-muted-foreground">Patient Name</div>
                <div className="font-medium">{claim.patientName}</div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-muted-foreground">Emirates ID</div>
                  <div className="font-mono text-xs">{claim.emiratesId}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">UHID</div>
                  <div className="font-mono text-xs">{claim.uhid}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-muted-foreground">Mobile</div>
                  <div>{claim.mobile}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Date of Birth</div>
                  <div>
                    {new Date(claim.dateOfBirth).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Insurance Information */}
          <div>
            <h3 className="font-semibold mb-2">Insurance Information</h3>
            <div className="grid gap-3">
              <div>
                <div className="text-muted-foreground">Insurance / TPA</div>
                <div className="font-medium">{claim.insurance} - {claim.tpaName}</div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-muted-foreground">Policy Number</div>
                  <div className="font-mono text-xs">{claim.policyNumber}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Membership ID</div>
                  <div className="font-mono text-xs">{claim.membershipId}</div>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Clinical Information */}
          <div>
            <h3 className="font-semibold mb-2">Clinical Information</h3>
            <div className="grid gap-3">
              <div>
                <div className="text-muted-foreground">Department</div>
                <div className="font-medium">{claim.department}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Consulting Doctor</div>
                <div>{claim.consultingDoctor}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Diagnosis</div>
                <div>{claim.diagnosis}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Visit Date</div>
                <div>
                  {new Date(claim.visitDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* ICD Codes */}
          <div>
            <h3 className="font-semibold mb-2">ICD Codes</h3>
            {claim.icdCodes.length > 0 ? (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Primary</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {claim.icdCodes.map((icd, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-xs">{icd.code}</TableCell>
                        <TableCell className="text-xs">{icd.description}</TableCell>
                        <TableCell>
                          {icd.isPrimary && (
                            <Badge variant="secondary" className="text-xs">
                              Primary
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-muted-foreground text-xs">No ICD codes entered</div>
            )}
          </div>

          <Separator />

          {/* CPT Codes */}
          <div>
            <h3 className="font-semibold mb-2">CPT Codes</h3>
            {claim.cptCodes.length > 0 ? (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {claim.cptCodes.map((cpt, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-xs">{cpt.code}</TableCell>
                        <TableCell className="text-xs">{cpt.description}</TableCell>
                        <TableCell>{cpt.quantity}</TableCell>
                        <TableCell className="text-right">
                          {new Intl.NumberFormat("en-AE", {
                            style: "currency",
                            currency: "AED",
                          }).format(cpt.amount)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-muted-foreground text-xs">No CPT codes entered</div>
            )}
          </div>

          <Separator />

          {/* Financial Information */}
          <div>
            <h3 className="font-semibold mb-2">Financial Information</h3>
            <div className="grid gap-3">
              <div>
                <div className="text-muted-foreground">Total Amount</div>
                <div className="font-medium text-lg">
                  {new Intl.NumberFormat("en-AE", {
                    style: "currency",
                    currency: "AED",
                  }).format(claim.totalAmount)}
                </div>
              </div>
              {claim.approvedAmount && (
                <div>
                  <div className="text-muted-foreground">Approved Amount</div>
                  <div className="font-medium text-lg text-green-700">
                    {new Intl.NumberFormat("en-AE", {
                      style: "currency",
                      currency: "AED",
                    }).format(claim.approvedAmount)}
                  </div>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Documents */}
          <div>
            <h3 className="font-semibold mb-2">Required Documents</h3>
            <div className="space-y-2">
              {claim.requiredDocuments.map((doc, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-xs">{doc.name}</span>
                  <Badge
                    variant={
                      doc.status === "uploaded"
                        ? "default"
                        : doc.status === "pending"
                          ? "secondary"
                          : "destructive"
                    }
                    className="text-xs"
                  >
                    {doc.status === "uploaded"
                      ? "Uploaded"
                      : doc.status === "pending"
                        ? "Pending"
                        : "Missing"}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Issues */}
          {claim.issues.length > 0 && (
            <>
              <div>
                <h3 className="font-semibold mb-2">Issues</h3>
                <IssueBadges issues={claim.issues} maxVisible={10} />
                <div className="mt-3 space-y-2">
                  {claim.issues.map((issue, index) => (
                    <div key={index} className="text-xs text-muted-foreground">
                      • {issue.message}
                    </div>
                  ))}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Approval Probability */}
          {claim.approvalProbability && (
            <>
              <div>
                <h3 className="font-semibold mb-2">Approval Probability</h3>
                <ApprovalProbabilityDisplay probability={claim.approvalProbability} />
                <div className="mt-3 text-xs text-muted-foreground">
                  {claim.approvalProbability.reasoning}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Metadata */}
          <div>
            <h3 className="font-semibold mb-2">Timeline</h3>
            <div className="grid gap-2 text-xs">
              <div>
                <div className="text-muted-foreground">Created</div>
                <div>
                  {new Date(claim.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Last Updated</div>
                <div>
                  {new Date(claim.updatedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              {claim.submissionDate && (
                <div>
                  <div className="text-muted-foreground">Submitted</div>
                  <div>
                    {new Date(claim.submissionDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              )}
              {claim.approvalDate && (
                <div>
                  <div className="text-muted-foreground">Approved</div>
                  <div>
                    {new Date(claim.approvalDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {claim.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Notes</h3>
                <div className="text-xs text-muted-foreground">{claim.notes}</div>
              </div>
            </>
          )}
        </div>
        <DrawerFooter>
          {claim.status === "ready_for_submission" && (
            <Button>Send for Approval</Button>
          )}
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
