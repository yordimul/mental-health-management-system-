"use client"

import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { patients, patientReports, doctorUpdates } from "@/lib/dummy-data"
import { Users, FileText, Bell, AlertCircle, Clock, TrendingUp, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function NurseDashboard() {
  const todayReports = patientReports.filter((r) => r.date === "2025-09-30").length
  const criticalPatients = patients.filter((p) => p.status === "critical").length
  const pendingUpdates = doctorUpdates.filter((u) => u.priority === "high").length

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar role="nurse" />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Welcome back, Sarah</h1>
            <p className="text-muted-foreground text-lg">Here's what's happening with your patients today</p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Patients"
              value={patients.length}
              icon={Users}
              trend={{ value: "+2 this week", positive: true }}
            />
            <StatCard
              title="Reports Today"
              value={todayReports}
              icon={FileText}
              trend={{ value: `${patients.length - todayReports} pending`, positive: false }}
            />
            <StatCard
              title="Critical Alerts"
              value={criticalPatients}
              icon={AlertCircle}
              className="border-destructive/20"
            />
            <StatCard
              title="New Updates"
              value={pendingUpdates}
              icon={Bell}
              trend={{ value: "From doctors", positive: true }}
            />
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <Link href="/nurse/report">
                  <Button className="w-full h-auto py-6 flex-col gap-2 bg-transparent" variant="outline">
                    <FileText className="h-6 w-6" />
                    <span className="font-semibold">Submit Daily Report</span>
                  </Button>
                </Link>
                <Link href="/nurse/updates">
                  <Button className="w-full h-auto py-6 flex-col gap-2 bg-transparent" variant="outline">
                    <Bell className="h-6 w-6" />
                    <span className="font-semibold">View Doctor Updates</span>
                  </Button>
                </Link>
                <Link href="/nurse/patients">
                  <Button className="w-full h-auto py-6 flex-col gap-2 bg-transparent" variant="outline">
                    <Users className="h-6 w-6" />
                    <span className="font-semibold">Manage Patients</span>
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Critical Patients */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                    Critical Patients
                  </span>
                  <Badge variant="destructive">{criticalPatients}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {patients
                  .filter((p) => p.status === "critical")
                  .map((patient) => (
                    <div
                      key={patient.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-destructive/5 border border-destructive/20"
                    >
                      <div className="space-y-1">
                        <p className="font-semibold text-foreground">{patient.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Room {patient.roomNumber} • {patient.condition}
                        </p>
                      </div>
                      <Link href="/nurse/report">
                        <Button size="sm" variant="destructive">
                          Report
                        </Button>
                      </Link>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Recent Doctor Updates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-secondary" />
                    Recent Doctor Updates
                  </span>
                  <Link href="/nurse/updates">
                    <Button variant="ghost" size="sm">
                      View All
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {doctorUpdates.slice(0, 2).map((update) => (
                  <div key={update.id} className="p-4 rounded-lg bg-secondary/5 border border-secondary/20 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{update.patientName}</p>
                        <p className="text-sm text-muted-foreground">{update.doctorName}</p>
                      </div>
                      <Badge variant={update.priority === "high" ? "destructive" : "secondary"}>
                        {update.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground line-clamp-2">{update.diagnosis}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
