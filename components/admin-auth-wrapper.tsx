"use client"

import { useStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"

export function AdminAuthWrapper({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const router = useRouter()
  const isAuthenticated = useStore((s) => s.isAuthenticated)

  useEffect(() => {
    const unsub = useStore.persist.onFinishHydration(() => setReady(true))
    if (useStore.persist.hasHydrated()) setReady(true)
    return unsub
  }, [])

  useEffect(() => {
    if (ready && !isAuthenticated) router.replace("/admin/login")
  }, [ready, isAuthenticated, router])

  if (!ready || !isAuthenticated) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
  }
  return <>{children}</>
}
