// Example Mongoose schemas for MongoDB integration
// Install: npm install mongoose

/*
import mongoose from 'mongoose'

// Patient Schema
const PatientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  roomNumber: { type: String, required: true },
  condition: { type: String, required: true },
  admissionDate: { type: Date, required: true },
  status: { type: String, enum: ['stable', 'critical', 'recovering'], default: 'stable' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

// Patient Report Schema
const PatientReportSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  patientName: { type: String, required: true },
  date: { type: Date, required: true },
  symptoms: { type: String, required: true },
  mood: { type: String, enum: ['excellent', 'good', 'fair', 'poor'], required: true },
  stressLevel: { type: Number, min: 1, max: 10, required: true },
  temperature: { type: Number, required: true },
  appetite: { type: String, enum: ['excellent', 'good', 'fair', 'poor'], required: true },
  medicationsTaken: [{ type: String }],
  condition: { type: String, required: true },
  notes: { type: String },
  nurseId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  nurseName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
})

// Doctor Update Schema
const DoctorUpdateSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  patientName: { type: String, required: true },
  date: { type: Date, required: true },
  diagnosis: { type: String, required: true },
  medications: [{ type: String }],
  therapy: { type: String, required: true },
  notes: { type: String },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorName: { type: String, required: true },
  priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
  followUpDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
})

// Health Metric Schema
const HealthMetricSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  date: { type: Date, required: true },
  mood: { type: Number, min: 1, max: 10 },
  stress: { type: Number, min: 1, max: 10 },
  appetite: { type: Number, min: 1, max: 10 },
  temperature: { type: Number },
  createdAt: { type: Date, default: Date.now },
})

// User Schema (for authentication)
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['nurse', 'doctor', 'admin'], required: true },
  createdAt: { type: Date, default: Date.now },
})

// Export models
export const Patient = mongoose.models.Patient || mongoose.model('Patient', PatientSchema)
export const PatientReport = mongoose.models.PatientReport || mongoose.model('PatientReport', PatientReportSchema)
export const DoctorUpdate = mongoose.models.DoctorUpdate || mongoose.model('DoctorUpdate', DoctorUpdateSchema)
export const HealthMetric = mongoose.models.HealthMetric || mongoose.model('HealthMetric', HealthMetricSchema)
export const User = mongoose.models.User || mongoose.model('User', UserSchema)
*/
