"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatPriceINR, formatPricePerSqFt, type InvestmentProject } from "@/lib/luxecircle-data"
import { ExternalLink, Loader2, Pencil, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<InvestmentProject[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await fetch("/api/projects")
      const data = await res.json()
      setProjects(data.projects || [])
    } catch {
      toast.error("Failed to load projects")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function confirmDelete() {
    if (!deleteId) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/projects/${deleteId}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Delete failed")
      toast.success("Project deleted")
      setDeleteId(null)
      await load()
    } catch {
      toast.error("Could not delete project")
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Server-backed CMS — changes publish to the live site.</p>
        </div>
        <Button asChild className="rounded-sm">
          <Link href="/admin/projects/new">
            <Plus className="mr-2 h-4 w-4" />
            Add project
          </Link>
        </Button>
      </div>

      <div className="space-y-3">
        {projects.map((p) => (
          <div key={p.id} className="flex flex-col gap-4 border border-border/80 bg-white p-5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-medium">{p.name}</h2>
                <Badge variant="secondary">{p.country === "india" ? "India" : "Sri Lanka"}</Badge>
                <Badge variant="outline">{p.aiVettingStatus}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {p.location} · {formatPricePerSqFt(p.pricePerSqFt)} · from {formatPriceINR(p.startingPrice)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm" className="rounded-sm">
                <Link href={`/projects/${p.slug}`} target="_blank">
                  <ExternalLink className="mr-1 h-4 w-4" />
                  Live
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="rounded-sm">
                <Link href={`/admin/projects/edit/${p.id}`}>
                  <Pencil className="mr-1 h-4 w-4" />
                  Edit
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="rounded-sm text-destructive" onClick={() => setDeleteId(p.id)}>
                <Trash2 className="mr-1 h-4 w-4" />
                Delete
              </Button>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <div className="border border-dashed p-10 text-center">
            <p className="text-muted-foreground">No projects yet.</p>
            <Button asChild className="mt-4 rounded-sm">
              <Link href="/admin/projects/new">Add project</Link>
            </Button>
          </div>
        )}
      </div>

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md border bg-white p-6">
            <h3 className="font-display text-2xl">Delete project?</h3>
            <p className="mt-2 text-sm text-muted-foreground">This removes it from the database and public listings.</p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="outline" className="rounded-sm" onClick={() => setDeleteId(null)}>
                Cancel
              </Button>
              <Button variant="destructive" className="rounded-sm" disabled={deleting} onClick={confirmDelete}>
                {deleting ? "Deleting…" : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
