"use client"

import { AdminAuthWrapper } from "@/components/admin-auth-wrapper"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Building2 } from "lucide-react"

export function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname === "/admin/login") return <>{children}</>

  return (
    <AdminAuthWrapper>
      <div className="min-h-screen bg-white">
        <header className="border-b h-16 flex items-center px-6 gap-6">
          <Link href="/admin" className="flex items-center gap-2 font-semibold"><Building2 className="h-5 w-5" />LuxeCircle Admin</Link>
          <nav className="flex gap-4 text-sm"><Link href="/admin">Dashboard</Link><Link href="/">View Site</Link></nav>
        </header>
        <main className="p-8">{children}</main>
      </div>
    </AdminAuthWrapper>
  )
}
