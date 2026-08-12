"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/lib/store"
import { formatPriceINR, formatPricePerSqFt } from "@/lib/luxecircle-data"
import { FolderKanban, LogOut, Pencil, Plus, RotateCcw } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function AdminDashboard() {
  const router = useRouter()
  const { projects, logout, resetProjects, user } = useStore()

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome{user?.name ? `, ${user.name}` : ""} — LuxeCircle control center</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild><Link href="/admin/projects/new"><Plus className="w-4 h-4 mr-2" />Add Project</Link></Button>
          <Button variant="outline" onClick={() => { logout(); router.push("/admin/login") }}><LogOut className="w-4 h-4 mr-2" />Logout</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardHeader><CardTitle className="text-sm">Projects</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{projects.length}</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Vetted</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{projects.filter((p) => p.aiVettingStatus === "Vetted").length}</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Under Review</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{projects.filter((p) => p.aiVettingStatus === "Under Review").length}</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Products</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{projects.reduce((a, p) => a + p.products.length, 0)}</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Curated Projects</CardTitle>
          <Button asChild variant="outline" size="sm"><Link href="/admin/projects"><FolderKanban className="w-4 h-4 mr-2" />Manage All</Link></Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {projects.map((p) => (
            <div key={p.id} className="flex flex-col gap-3 border-b pb-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{p.name}</p>
                  <Badge variant="secondary">{p.country === "india" ? "India" : "Sri Lanka"}</Badge>
                  <Badge>{p.aiVettingStatus}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{p.location} · {formatPricePerSqFt(p.pricePerSqFt)} · {formatPriceINR(p.startingPrice)}</p>
              </div>
              <div className="flex gap-2">
                <Button asChild variant="outline" size="sm"><Link href={`/projects/${p.slug}`}>View Live</Link></Button>
                <Button asChild variant="outline" size="sm"><Link href={`/admin/projects/edit/${p.id}`}><Pencil className="w-4 h-4 mr-1" />Edit</Link></Button>
              </div>
            </div>
          ))}
          {projects.length === 0 && <p className="text-muted-foreground">No projects. Add one to get started.</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-sm">Maintenance</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">Restore seed projects (Chapora Riverside) if data gets out of sync.</p>
          <Button
            variant="outline"
            onClick={() => {
              resetProjects()
              toast.success("Projects reset to seed data")
            }}
          >
            <RotateCcw className="w-4 h-4 mr-2" />Reset Projects
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
