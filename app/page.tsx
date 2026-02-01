import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Stethoscope, Activity, UserCog } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center space-y-12">
          {/* Logo and Title */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-lg">
                <Heart className="h-10 w-10 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-foreground text-balance">MediCare Hospital Management</h1>
            <p className="text-xl text-muted-foreground max-w-2xl text-pretty">
              Streamlined healthcare management for nurses and doctors. Access patient records, submit reports, and
              track health metrics all in one place.
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl">
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-secondary/50">
              <CardContent className="p-8 space-y-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                  <Activity className="h-8 w-8 text-secondary" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-foreground">Nurse Portal</h2>
                  <p className="text-muted-foreground text-pretty">
                    Submit daily patient reports, view doctor updates, and manage patient care activities.
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Daily patient reporting
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Doctor recommendations
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Patient management
                  </li>
                </ul>
                <Link href="login" className="block">
                  <Button className="w-full bg-secondary hover:bg-secondary/90" size="lg">
                    Enter Nurse Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
              <CardContent className="p-8 space-y-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Stethoscope className="h-8 w-8 text-primary" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-foreground">Doctor Portal</h2>
                  <p className="text-muted-foreground text-pretty">
                    Review patient history, write diagnoses, and track health trends with detailed analytics.
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Diagnosis & prescriptions
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Patient history review
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Health trend analytics
                  </li>
                </ul>
                <Link href="/login" className="block">
                  <Button className="w-full" size="lg">
                    Enter Doctor Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Admin Portal Card - Added */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-500/50">
              <CardContent className="p-8 space-y-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
                  <UserCog className="h-8 w-8 text-purple-500" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-foreground">Admin Portal</h2>
                  <p className="text-muted-foreground text-pretty">
                    Manage users, system settings, and oversee hospital operations and analytics.
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                    User management
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                    System configuration
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                    Operational analytics
                  </li>
                </ul>
                <Link href="/login" className="block">
                  <Button className="w-full bg-purple-500 hover:bg-purple-600" size="lg">
                    Enter Admin Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl pt-8">
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-foreground">Patient-Centered</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Comprehensive patient tracking and care coordination
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <Activity className="h-6 w-6 text-secondary" />
                </div>
              </div>
              <h3 className="font-semibold text-foreground">Real-Time Updates</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Instant communication between nurses and doctors
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Stethoscope className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold text-foreground">Data-Driven</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                Visual analytics for better clinical decisions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}