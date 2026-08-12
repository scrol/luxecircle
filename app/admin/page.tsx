"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { formatPriceINR } from "@/lib/luxecircle-data"
import { LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function AdminDashboard() {
  const router = useRouter()
  const { projects, logout } = useStore()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div><h1 className="text-3xl font-bold">Dashboard</h1><p className="text-muted-foreground">LuxeCircle admin control center</p></div>
        <Button variant="outline" onClick={() => { logout(); router.push("/admin/login") }}><LogOut className="w-4 h-4 mr-2" />Logout</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardHeader><CardTitle className="text-sm">Projects</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{projects.length}</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Vetted</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{projects.filter((p) => p.aiVettingStatus === "Vetted").length}</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Products</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{projects.reduce((a, p) => a + p.products.length, 0)}</p></CardContent></Card>
      </div>
      <Card>
        <CardHeader><CardTitle>Curated Projects</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {projects.map((p) => (
            <div key={p.id} className="flex items-center justify-between border-b pb-4 last:border-0">
              <div><p className="font-medium">{p.name}</p><p className="text-sm text-muted-foreground">{p.location} · {formatPriceINR(p.startingPrice)}</p></div>
              <Link href={`/projects/${p.slug}`}><Button variant="outline" size="sm">View Live</Button></Link>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
