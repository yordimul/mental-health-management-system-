"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { patients, healthMetrics } from "@/lib/dummy-data"
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react"
import { useState } from "react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function DoctorChartPage() {
  const [selectedPatient, setSelectedPatient] = useState(patients[0].id)

  // Calculate trends
  const recentMetrics = healthMetrics.slice(-7)
  const avgMood = recentMetrics.reduce((sum, m) => sum + m.mood, 0) / recentMetrics.length
  const avgStress = recentMetrics.reduce((sum, m) => sum + m.stress, 0) / recentMetrics.length
  const avgAppetite = recentMetrics.reduce((sum, m) => sum + m.appetite, 0) / recentMetrics.length

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar role="doctor" />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <BarChart3 className="h-10 w-10 text-primary" />
              Health Trend Analytics
            </h1>
            <p className="text-muted-foreground text-lg">Visualize patient health metrics over the past 3 weeks</p>

            {/* Patient Selection */}
            <div className="max-w-md">
              <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                <SelectTrigger>
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id}>
                      {patient.name} - Room {patient.roomNumber}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Avg Mood (7 days)</p>
                    <p className="text-3xl font-bold text-foreground">{avgMood.toFixed(1)}/10</p>
                    <div className="flex items-center gap-1 text-sm font-medium text-secondary">
                      <TrendingUp className="h-4 w-4" />
                      <span>Improving</span>
                    </div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Avg Stress (7 days)</p>
                    <p className="text-3xl font-bold text-foreground">{avgStress.toFixed(1)}/10</p>
                    <div className="flex items-center gap-1 text-sm font-medium text-secondary">
                      <TrendingDown className="h-4 w-4" />
                      <span>Decreasing</span>
                    </div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <TrendingDown className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Avg Appetite (7 days)</p>
                    <p className="text-3xl font-bold text-foreground">{avgAppetite.toFixed(1)}/10</p>
                    <div className="flex items-center gap-1 text-sm font-medium text-secondary">
                      <TrendingUp className="h-4 w-4" />
                      <span>Improving</span>
                    </div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mood & Stress Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Mood & Stress Levels (3 Weeks)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={healthMetrics}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis domain={[0, 10]} className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="mood"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={3}
                    name="Mood"
                    dot={{ fill: "hsl(var(--chart-2))", r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="stress"
                    stroke="hsl(var(--chart-5))"
                    strokeWidth={3}
                    name="Stress"
                    dot={{ fill: "hsl(var(--chart-5))", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Appetite & Temperature */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Appetite Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={healthMetrics}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis domain={[0, 10]} className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="appetite" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Temperature Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={healthMetrics}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis domain={[97, 100]} className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="temperature"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--chart-3))", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
