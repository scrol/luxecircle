"use client"

import { ProjectForm } from "@/components/admin/project-form"
import { Button } from "@/components/ui/button"
import { formToProject, projectToForm, type ProjectFormValues } from "@/lib/project-form"
import { useStore } from "@/lib/store"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export default function EditProjectPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const projects = useStore((s) => s.projects)
  const updateProject = useStore((s) => s.updateProject)
  const hasHydrated = useStore((s) => s.hasHydrated)
  const project = projects.find((p) => p.id === params.id)
  const [values, setValues] = useState<ProjectFormValues | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (project) setValues(projectToForm(project))
  }, [project])

  useEffect(() => {
    if (hasHydrated && !project) {
      toast.error("Project not found")
      router.replace("/admin/projects")
    }
  }, [hasHydrated, project, router])

  if (!hasHydrated || !values || !project) {
    return <div className="flex min-h-[40vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
  }

  function handleSubmit() {
    if (!values || !project) return
    if (!values.name.trim() || !values.slug.trim()) {
      toast.error("Name and slug are required")
      return
    }
    const slugTaken = projects.some((p) => p.slug === values.slug.trim() && p.id !== project.id)
    if (slugTaken) {
      toast.error("Another project already uses this slug")
      return
    }
    setSubmitting(true)
    try {
      const updated = formToProject(values, project)
      updateProject(project.id, updated)
      toast.success("Project updated")
      router.push("/admin/projects")
    } catch {
      toast.error("Failed to update project")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm"><Link href="/admin/projects"><ArrowLeft className="w-4 h-4 mr-1" />Back</Link></Button>
        <div>
          <h1 className="text-3xl font-bold">Edit Project</h1>
          <p className="text-muted-foreground">{project.name}</p>
        </div>
      </div>
      <ProjectForm values={values} onChange={setValues} onSubmit={handleSubmit} submitting={submitting} submitLabel="Save Changes" />
    </div>
  )
}
