"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { patientReports, patients } from "@/lib/dummy-data"
import { ClipboardList, Search, Calendar, Thermometer, Activity } from "lucide-react"
import { useState } from "react"

export default function DoctorHistoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPatient, setSelectedPatient] = useState("all")

  const filteredReports = patientReports.filter((report) => {
    const matchesSearch = report.patientName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPatient = selectedPatient === "all" || report.patientId === selectedPatient
    return matchesSearch && matchesPatient
  })

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar role="doctor" />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <ClipboardList className="h-10 w-10 text-primary" />
              Patient History
            </h1>
            <p className="text-muted-foreground text-lg">Review comprehensive patient reports from nursing staff</p>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search by patient name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                <SelectTrigger className="w-full sm:w-[250px]">
                  <SelectValue placeholder="Filter by patient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Patients</SelectItem>
                  {patients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id}>
                      {patient.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Reports List */}
          <div className="space-y-6">
            {filteredReports.map((report) => (
              <Card key={report.id} className="overflow-hidden">
                <CardHeader className="bg-secondary/5 border-b">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-2xl">{report.patientName}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {report.date}
                        </span>
                        <span>Reported by {report.nurseName}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-sm px-3 py-1">
                      {report.mood} mood
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  {/* Vital Signs */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Thermometer className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Temperature</p>
                        <p className="text-lg font-semibold text-foreground">{report.temperature}°F</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
                        <Activity className="h-5 w-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Stress Level</p>
                        <p className="text-lg font-semibold text-foreground">{report.stressLevel}/10</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Activity className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Appetite</p>
                        <p className="text-lg font-semibold text-foreground capitalize">{report.appetite}</p>
                      </div>
                    </div>
                  </div>

                  {/* Symptoms */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">Symptoms</h3>
                    <p className="text-muted-foreground">{report.symptoms}</p>
                  </div>

                  {/* Medications */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-foreground">Medications Taken</h3>
                    <div className="space-y-2">
                      {report.medicationsTaken.map((med, index) => (
                        <div key={index} className="flex items-center gap-2 text-muted-foreground">
                          <div className="h-2 w-2 rounded-full bg-secondary" />
                          <span>{med}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Condition */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">Current Condition</h3>
                    <p className="text-muted-foreground">{report.condition}</p>
                  </div>

                  {/* Notes */}
                  {report.notes && (
                    <div className="space-y-2 p-4 bg-muted/50 rounded-lg">
                      <h3 className="font-semibold text-foreground">Nurse Notes</h3>
                      <p className="text-muted-foreground">{report.notes}</p>
                    </div>
                  )}

                  {/* Action Button */}
                  <div className="pt-4 border-t">
                    <Button>Respond with Treatment Plan</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
