"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { doctorUpdates } from "@/lib/dummy-data"
import { Bell, Search, Calendar, Pill, Activity, FileText } from "lucide-react"
import { useState } from "react"

export default function NurseUpdatesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredUpdates = doctorUpdates.filter((update) =>
    update.patientName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar role="nurse" />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Bell className="h-10 w-10 text-primary" />
              Doctor Updates
            </h1>
            <p className="text-muted-foreground text-lg">Latest recommendations and treatment plans from doctors</p>

            {/* Search */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by patient name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Updates List */}
          <div className="space-y-6">
            {filteredUpdates.map((update) => (
              <Card key={update.id} className="overflow-hidden">
                <CardHeader className="bg-primary/5 border-b">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-2xl">{update.patientName}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {update.date}
                        </span>
                        <span>By {update.doctorName}</span>
                      </div>
                    </div>
                    <Badge
                      variant={
                        update.priority === "high"
                          ? "destructive"
                          : update.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                      className="text-sm px-3 py-1"
                    >
                      {update.priority} priority
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  {/* Diagnosis */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      Diagnosis
                    </h3>
                    <p className="text-muted-foreground pl-7">{update.diagnosis}</p>
                  </div>

                  {/* Medications */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      <Pill className="h-5 w-5 text-secondary" />
                      Medications
                    </h3>
                    <div className="pl-7 space-y-2">
                      {update.medications.map((med, index) => (
                        <div key={index} className="flex items-center gap-2 text-muted-foreground">
                          <div className="h-2 w-2 rounded-full bg-secondary" />
                          <span>{med}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Therapy */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary" />
                      Therapy & Care Instructions
                    </h3>
                    <p className="text-muted-foreground pl-7">{update.therapy}</p>
                  </div>

                  {/* Notes */}
                  {update.notes && (
                    <div className="space-y-2 p-4 bg-muted/50 rounded-lg">
                      <h3 className="font-semibold text-foreground">Additional Notes</h3>
                      <p className="text-muted-foreground">{update.notes}</p>
                    </div>
                  )}

                  {/* Action Button */}
                  <div className="pt-4 border-t">
                    <Button className="w-full sm:w-auto">Mark as Acknowledged</Button>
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
