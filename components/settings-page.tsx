"use client"

import * as React from "react"
import { IconCheck, IconX, IconRefresh } from "@tabler/icons-react"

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
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"

export function SettingsPage() {
  const [clinicName, setClinicName] = React.useState("Al-Mansoori Medical Center")
  const [clinicLicense, setClinicLicense] = React.useState("DHA-LIC-2024-001")
  const [clinicAddress, setClinicAddress] = React.useState("Dubai Healthcare City, Dubai, UAE")
  const [defaultInsurance, setDefaultInsurance] = React.useState("Daman")
  const [extensionSync, setExtensionSync] = React.useState(true)
  const [lastSync, setLastSync] = React.useState(new Date().toISOString())

  const logs = [
    {
      id: 1,
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      level: "info",
      message: "Extension sync completed successfully",
    },
    {
      id: 2,
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      level: "info",
      message: "Pre-auth analysis completed for VIS-2024-001",
    },
    {
      id: 3,
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      level: "warning",
      message: "EMR extraction failed for VIS-2024-005",
    },
    {
      id: 4,
      timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      level: "info",
      message: "Extension sync completed successfully",
    },
    {
      id: 5,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      level: "info",
      message: "Settings updated",
    },
  ]

  const users = [
    {
      id: 1,
      name: "Dr. Ahmed Al-Mansoori",
      email: "ahmed@clinic.ae",
      role: "Administrator",
      status: "Active",
    },
    {
      id: 2,
      name: "Dr. Sarah Al-Mazrouei",
      email: "sarah@clinic.ae",
      role: "Physician",
      status: "Active",
    },
    {
      id: 3,
      name: "Fatima Al-Zahra",
      email: "fatima@clinic.ae",
      role: "Billing Staff",
      status: "Active",
    },
  ]

  const handleSync = () => {
    setLastSync(new Date().toISOString())
    console.log("Syncing extension...")
  }

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      {/* Clinic Details */}
      <Card>
        <CardHeader>
          <CardTitle>Clinic Details</CardTitle>
          <CardDescription>Update your clinic information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="clinic-name">Clinic Name</Label>
            <Input
              id="clinic-name"
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="clinic-license">License Number</Label>
            <Input
              id="clinic-license"
              value={clinicLicense}
              onChange={(e) => setClinicLicense(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="clinic-address">Address</Label>
            <Input
              id="clinic-address"
              value={clinicAddress}
              onChange={(e) => setClinicAddress(e.target.value)}
            />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Default Insurance Config */}
      <Card>
        <CardHeader>
          <CardTitle>Default Insurance Configuration</CardTitle>
          <CardDescription>Set default insurance provider preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="default-insurance">Default Insurance Provider</Label>
            <Select value={defaultInsurance} onValueChange={setDefaultInsurance}>
              <SelectTrigger id="default-insurance">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Daman">Daman</SelectItem>
                <SelectItem value="NextCare">NextCare</SelectItem>
                <SelectItem value="NGI">NGI</SelectItem>
                <SelectItem value="Aafiya">Aafiya</SelectItem>
                <SelectItem value="Sukoon">Sukoon</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button>Save Configuration</Button>
        </CardContent>
      </Card>

      {/* Extension Sync Status */}
      <Card>
        <CardHeader>
          <CardTitle>Extension Sync Status</CardTitle>
          <CardDescription>Manage extension synchronization</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto Sync</Label>
              <div className="text-sm text-muted-foreground">
                Automatically sync with EMR system
              </div>
            </div>
            <Switch checked={extensionSync} onCheckedChange={setExtensionSync} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Last Sync</div>
              <div className="text-sm text-muted-foreground">
                {new Date(lastSync).toLocaleString()}
              </div>
            </div>
            <Button variant="outline" onClick={handleSync}>
              <IconRefresh className="size-4 mr-2" />
              Sync Now
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
              <IconCheck className="size-3 mr-1" />
              Connected
            </Badge>
            <span className="text-sm text-muted-foreground">
              Extension is connected and syncing
            </span>
          </div>
        </CardContent>
      </Card>

      {/* User Access Roles */}
      <Card>
        <CardHeader>
          <CardTitle>User Access Roles</CardTitle>
          <CardDescription>Manage user permissions and access</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{user.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        user.status === "Active"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                          : ""
                      }
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Button className="mt-4" variant="outline">
            Add User
          </Button>
        </CardContent>
      </Card>

      {/* Logs */}
      <Card>
        <CardHeader>
          <CardTitle>System Logs</CardTitle>
          <CardDescription>Recent system activity and events</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Message</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(log.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        log.level === "warning"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                          : ""
                      }
                    >
                      {log.level}
                    </Badge>
                  </TableCell>
                  <TableCell>{log.message}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* API Key (Optional) */}
      <Card>
        <CardHeader>
          <CardTitle>API Key Management</CardTitle>
          <CardDescription>Manage API keys for integrations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="api-key">API Key</Label>
            <div className="flex gap-2">
              <Input
                id="api-key"
                type="password"
                value="sk_live_••••••••••••••••••••••••"
                readOnly
              />
              <Button variant="outline">Show</Button>
              <Button variant="outline">Regenerate</Button>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Keep your API key secure. Do not share it publicly.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


