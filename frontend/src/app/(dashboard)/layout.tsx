"use client"
import Link from "next/link"
import { Mic, BarChart3, History, Settings, LogOut } from "lucide-react"
import { useAuthStore } from "@/lib/stores/authStore"
import { useRouter } from "next/navigation"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const logout = useAuthStore(s => s.logout)
  const router = useRouter()

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <div className="w-64 glassmorphism border-r border-border p-4 hidden md:block">
        <div className="text-2xl font-bold text-primary mb-8">BanglaSTT</div>
        <nav className="space-y-2">
          {[
            { icon: Mic, label: "Live Recording", href: "/live" },
            { icon: BarChart3, label: "Dashboard", href: "/dashboard" },
            { icon: History, label: "History", href: "/history" },
            { icon: Settings, label: "Settings", href: "/settings" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
          <button
            onClick={() => { logout(); router.push("/login") }}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted w-full text-left mt-8"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  )
}
