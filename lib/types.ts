export interface Patient {
  id: string
  name: string
  age: number
  gender: "Male" | "Female" | "Other"
  roomNumber: string
  diagnosis: string // Changed from 'condition' to 'diagnosis' for mental health context
  admissionDate: string
  status: "stable" | "at-risk" | "improving" // Changed 'critical' to 'at-risk' and 'recovering' to 'improving'
  riskLevel: "low" | "medium" | "high" // Risk assessment for self-harm/suicide
}

export interface PatientReport {
  id: string
  patientId: string
  patientName: string
  date: string
  behaviorObservations: string // Changed from 'symptoms' to behavior observations
  mood: "excellent" | "good" | "fair" | "poor"
  anxietyLevel: number // 1-10, changed from stressLevel to be more specific
  sleepQuality: "excellent" | "good" | "fair" | "poor" // Added sleep quality
  appetite: "excellent" | "good" | "fair" | "poor"
  socialInteraction: "engaged" | "cooperative" | "withdrawn" | "agitated" // Added social interaction
  therapyAttendance: "attended" | "refused" | "not-scheduled" // Added therapy attendance
  medicationsTaken: string[]
  progressNotes: string // Changed from 'condition' to progress notes
  safetyCheck: string // Added safety check notes
  notes: string
  nurseId: string
  nurseName: string
}

export interface DoctorUpdate {
  id: string
  patientId: string
  patientName: string
  date: string
  psychiatricAssessment: string // Changed from 'diagnosis' to psychiatric assessment
  medications: string[]
  therapyPlan: string // Changed from 'therapy' to therapy plan
  notes: string
  doctorId: string
  doctorName: string
  priority: "high" | "medium" | "low"
  riskAssessment: string // Added risk assessment
}

export interface HealthMetric {
  date: string
  mood: number
  anxiety: number // Changed from stress to anxiety
  sleep: number // Changed from appetite to sleep
  socialEngagement: number // Changed from temperature to social engagement
}
