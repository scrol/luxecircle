"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { BRAND } from "@/lib/luxecircle-data"

const NAV = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/leads", label: "Enquiries" },
  { href: "/admin/projects/new", label: "Add project" },
]

export function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  if (pathname === "/admin/login") return <>{children}</>

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.replace("/admin/login")
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-[hsl(210,18%,97%)]">
      <header className="flex h-16 items-center gap-6 border-b border-border/80 bg-white px-6">
        <Link href="/admin" className="font-display text-xl tracking-tight">
          {BRAND.name} <span className="text-sm font-sans font-normal text-muted-foreground">Admin</span>
        </Link>
        <nav className="flex flex-1 gap-4 text-sm">
          {NAV.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                {item.label}
              </Link>
            )
          })}
          <Link href="/" className="text-muted-foreground hover:text-foreground">
            View site
          </Link>
        </nav>
        <Button variant="outline" size="sm" className="rounded-sm" onClick={logout}>
          Sign out
        </Button>
      </header>
      <main className="p-6 md:p-10">{children}</main>
    </div>
  )
}
