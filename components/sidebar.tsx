"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, FileText, Bell, ClipboardList, Users, BarChart3, Stethoscope, Brain } from "lucide-react"

interface SidebarProps {
  role: "nurse" | "doctor"
}

const nurseLinks = [
  { href: "/nurse/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/nurse/report", label: "Daily Report", icon: FileText },
  { href: "/nurse/updates", label: "Doctor Updates", icon: Bell },
  { href: "/nurse/patients", label: "Patients", icon: Users },
]

const doctorLinks = [
  { href: "/doctor/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/doctor/diagnosis", label: "Diagnosis", icon: Stethoscope },
  { href: "/doctor/history", label: "Patient History", icon: ClipboardList },
  { href: "/doctor/chart", label: "Health Charts", icon: BarChart3 },
  { href: "/doctor/patients", label: "Patients", icon: Users },
]

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()
  const links = role === "nurse" ? nurseLinks : doctorLinks

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border">
      <div className="flex h-full flex-col">
        {/* Logo/Header */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary">
            <Brain className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-sidebar-foreground">MindCare</h1>
            <p className="text-xs text-sidebar-foreground/60 capitalize">{role} Portal</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                )}
              >
                <Icon className="h-5 w-5" />
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* User Info */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent/30 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground font-semibold">
              {role === "nurse" ? "N" : "D"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {role === "nurse" ? "Sarah Johnson" : "Dr. Michael Chen"}
              </p>
              <p className="text-xs text-sidebar-foreground/60 truncate">
                {role === "nurse" ? "Registered Nurse" : "Chief Physician"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
