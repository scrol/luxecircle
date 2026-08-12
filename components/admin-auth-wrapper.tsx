"use client"

import { useStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Loader2 } from "lucide-react"

export function AdminAuthWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const isAuthenticated = useStore((s) => s.isAuthenticated)
  const hasHydrated = useStore((s) => s.hasHydrated)

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) router.replace("/admin/login")
  }, [hasHydrated, isAuthenticated, router])

  if (!hasHydrated || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }
  return <>{children}</>
}
