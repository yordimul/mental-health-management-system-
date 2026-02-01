"use client"

import type React from "react"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { patients } from "@/lib/dummy-data"
import { Stethoscope, Save, User, AlertCircle } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function DoctorDiagnosisPage() {
  const { toast } = useToast()
  const [medications, setMedications] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Diagnosis Submitted",
      description: "Treatment plan has been sent to nursing staff.",
    })
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar role="doctor" />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Stethoscope className="h-10 w-10 text-primary" />
              Write Diagnosis
            </h1>
            <p className="text-muted-foreground text-lg">
              Create comprehensive treatment plans and medical recommendations
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Patient Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Patient Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Select Patient</Label>
                  <Select required>
                    <SelectTrigger id="patient">
                      <SelectValue placeholder="Choose a patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map((patient) => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name} - Room {patient.roomNumber} ({patient.condition})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Priority Level</Label>
                  <Select required>
                    <SelectTrigger id="priority">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High - Immediate attention required</SelectItem>
                      <SelectItem value="medium">Medium - Standard care</SelectItem>
                      <SelectItem value="low">Low - Routine follow-up</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Diagnosis */}
            <Card>
              <CardHeader>
                <CardTitle>Diagnosis & Assessment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="diagnosis">Primary Diagnosis</Label>
                  <Textarea
                    id="diagnosis"
                    placeholder="Enter detailed diagnosis and medical assessment..."
                    rows={4}
                    required
                  />
                  <p className="text-sm text-muted-foreground">Include primary condition, severity, and prognosis</p>
                </div>
              </CardContent>
            </Card>

            {/* Treatment Plan */}
            <Card>
              <CardHeader>
                <CardTitle>Treatment Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="medications">Medications</Label>
                  <Textarea
                    id="medications"
                    value={medications}
                    onChange={(e) => setMedications(e.target.value)}
                    placeholder="List medications with dosage and frequency (one per line)&#10;Example: Ibuprofen 400mg TID&#10;Example: Amoxicillin 500mg BID for 7 days"
                    rows={5}
                    required
                  />
                  <p className="text-sm text-muted-foreground">Include drug name, dosage, frequency, and duration</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="therapy">Therapy & Care Instructions</Label>
                  <Textarea
                    id="therapy"
                    placeholder="Describe recommended therapy, exercises, or care procedures..."
                    rows={4}
                    required
                  />
                  <p className="text-sm text-muted-foreground">
                    Physical therapy, dietary restrictions, activity limitations, etc.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Additional Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-primary" />
                  Additional Notes & Monitoring
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="notes">Clinical Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Additional observations, warnings, or special instructions for nursing staff..."
                    rows={4}
                  />
                  <p className="text-sm text-muted-foreground">
                    Include monitoring requirements, warning signs, or follow-up instructions
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="followup">Follow-up Date</Label>
                  <Input id="followup" type="date" required />
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button type="submit" size="lg" className="flex-1">
                <Save className="mr-2 h-5 w-5" />
                Submit Diagnosis & Treatment Plan
              </Button>
              <Button type="button" variant="outline" size="lg">
                Save Draft
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
