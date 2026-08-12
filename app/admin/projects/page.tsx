"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatPriceINR, formatPricePerSqFt } from "@/lib/luxecircle-data"
import { useStore } from "@/lib/store"
import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"

export default function AdminProjectsPage() {
  const { projects, deleteProject } = useStore()
  const [deleteId, setDeleteId] = useState<string | null>(null)

  function confirmDelete() {
    if (!deleteId) return
    deleteProject(deleteId)
    toast.success("Project deleted")
    setDeleteId(null)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground">Create, edit, and manage curated investment projects</p>
        </div>
        <Button asChild>
          <Link href="/admin/projects/new"><Plus className="w-4 h-4 mr-2" />Add Project</Link>
        </Button>
      </div>

      <div className="space-y-4">
        {projects.map((p) => (
          <Card key={p.id}>
            <CardContent className="p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold text-lg">{p.name}</h2>
                  <Badge variant="secondary">{p.country === "india" ? "India" : "Sri Lanka"}</Badge>
                  <Badge className={p.aiVettingStatus === "Vetted" ? "bg-emerald-600 text-white border-0" : ""}>{p.aiVettingStatus}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{p.location} · {formatPricePerSqFt(p.pricePerSqFt)} · from {formatPriceINR(p.startingPrice)}</p>
                <p className="text-sm text-muted-foreground line-clamp-1">{p.tagline}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/projects/${p.slug}`} target="_blank"><ExternalLink className="w-4 h-4 mr-1" />View Live</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/admin/projects/edit/${p.id}`}><Pencil className="w-4 h-4 mr-1" />Edit</Link>
                </Button>
                <Button variant="outline" size="sm" className="text-destructive" onClick={() => setDeleteId(p.id)}>
                  <Trash2 className="w-4 h-4 mr-1" />Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {projects.length === 0 && (
          <Card>
            <CardHeader><CardTitle>No projects yet</CardTitle></CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Add your first curated project to populate the public site.</p>
              <Button asChild><Link href="/admin/projects/new">Add Project</Link></Button>
            </CardContent>
          </Card>
        )}
      </div>

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <Card className="w-full max-w-md">
            <CardHeader><CardTitle>Delete project?</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">This removes the project from the admin store and public listings. This cannot be undone unless you reset projects.</p>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
                <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
