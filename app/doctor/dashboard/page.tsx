"use client"

import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { patients, patientReports, doctorUpdates } from "@/lib/dummy-data"
import { Users, ClipboardList, AlertCircle, TrendingUp, FileText, ArrowRight, Stethoscope } from "lucide-react"
import Link from "next/link"
import ProtectedRoute from '@/components/ProtectedRoute';

export default function DoctorDashboard() {
  const totalPatients = patients.length
  const criticalPatients = patients.filter((p) => p.status === "critical").length
  const pendingReports = patientReports.length
  const recentUpdates = doctorUpdates.length

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-background">
        <Sidebar role="doctor" />
        <main className="flex-1 ml-64 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-foreground">Welcome back, Dr. Chen</h1>
              <p className="text-muted-foreground text-lg">Review patient reports and manage treatment plans</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Patients"
                value={totalPatients}
                icon={Users}
                trend={{ value: "Under your care", positive: true }}
              />
              <StatCard
                title="Pending Reports"
                value={pendingReports}
                icon={FileText}
                trend={{ value: "To review", positive: false }}
              />
              <StatCard
                title="Critical Cases"
                value={criticalPatients}
                icon={AlertCircle}
                className="border-destructive/20"
              />
              <StatCard
                title="Updates Sent"
                value={recentUpdates}
                icon={TrendingUp}
                trend={{ value: "This week", positive: true }}
              />
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  <Link href="/doctor/diagnosis">
                    <Button className="w-full h-auto py-6 flex-col gap-2 bg-transparent" variant="outline">
                      <Stethoscope className="h-6 w-6" />
                      <span className="font-semibold">Write Diagnosis</span>
                    </Button>
                  </Link>
                  <Link href="/doctor/history">
                    <Button className="w-full h-auto py-6 flex-col gap-2 bg-transparent" variant="outline">
                      <ClipboardList className="h-6 w-6" />
                      <span className="font-semibold">Patient History</span>
                    </Button>
                  </Link>
                  <Link href="/doctor/chart">
                    <Button className="w-full h-auto py-6 flex-col gap-2 bg-transparent" variant="outline">
                      <TrendingUp className="h-6 w-6" />
                      <span className="font-semibold">View Charts</span>
                    </Button>
                  </Link>
                  <Link href="/doctor/patients">
                    <Button className="w-full h-auto py-6 flex-col gap-2 bg-transparent" variant="outline">
                      <Users className="h-6 w-6" />
                      <span className="font-semibold">All Patients</span>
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
                        <Link href="/doctor/diagnosis">
                          <Button size="sm" variant="destructive">
                            Review
                          </Button>
                        </Link>
                      </div>
                    ))}
                </CardContent>
              </Card>

              {/* Recent Nurse Reports */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-secondary" />
                      Recent Nurse Reports
                    </span>
                    <Link href="/doctor/history">
                      <Button variant="ghost" size="sm">
                        View All
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {patientReports.slice(0, 2).map((report) => (
                    <div key={report.id} className="p-4 rounded-lg bg-secondary/5 border border-secondary/20 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-foreground">{report.patientName}</p>
                          <p className="text-sm text-muted-foreground">
                            By {report.nurseName} • {report.date}
                          </p>
                        </div>
                        <Badge variant="secondary">{report.mood}</Badge>
                      </div>
                      <p className="text-sm text-foreground line-clamp-2">{report.symptoms}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}