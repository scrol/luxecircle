"use client"

import { AdminAuthWrapper } from "@/components/admin-auth-wrapper"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/projects/new", label: "Add Project" },
]

export function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname === "/admin/login") return <>{children}</>

  return (
    <AdminAuthWrapper>
      <div className="min-h-screen bg-white">
        <header className="border-b h-16 flex items-center px-6 gap-6">
          <Link href="/admin" className="flex items-center gap-2 font-semibold">
            <Building2 className="h-5 w-5" />
            LuxeCircle Admin
          </Link>
          <nav className="flex gap-4 text-sm">
            {NAV.map((item) => {
              const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(active ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground")}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link href="/" className="text-muted-foreground hover:text-foreground">View Site</Link>
          </nav>
        </header>
        <main className="p-8">{children}</main>
      </div>
    </AdminAuthWrapper>
  )
}
