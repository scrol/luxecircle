"use client"

import { ProjectForm } from "@/components/admin/project-form"
import { Button } from "@/components/ui/button"
import { formToProject, projectToForm, type ProjectFormValues } from "@/lib/project-form"
import type { InvestmentProject } from "@/lib/luxecircle-data"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export default function EditProjectPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const [project, setProject] = useState<InvestmentProject | null>(null)
  const [values, setValues] = useState<ProjectFormValues | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/projects/${params.id}`)
        if (!res.ok) throw new Error("Not found")
        const data = await res.json()
        setProject(data.project)
        setValues(projectToForm(data.project))
      } catch {
        toast.error("Project not found")
        router.replace("/admin/projects")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [params.id, router])

  if (loading || !values || !project) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  async function handleSubmit() {
    if (!values || !project) return
    if (!values.name.trim() || !values.slug.trim()) {
      toast.error("Name and slug are required")
      return
    }
    setSubmitting(true)
    try {
      const updated = formToProject(values, project)
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || "Failed")
      toast.success("Project saved")
      router.push("/admin/projects")
      router.refresh()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/admin/projects">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back
          </Link>
        </Button>
        <div>
          <h1 className="font-display text-3xl tracking-tight">Edit project</h1>
          <p className="text-muted-foreground">{project.name}</p>
        </div>
      </div>
      <ProjectForm values={values} onChange={setValues} onSubmit={handleSubmit} submitting={submitting} submitLabel="Save changes" />
    </div>
  )
}
