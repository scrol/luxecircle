"use client"

import { ProjectForm } from "@/components/admin/project-form"
import { Button } from "@/components/ui/button"
import { emptyProjectForm, formToProject, type ProjectFormValues } from "@/lib/project-form"
import { useStore } from "@/lib/store"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

export default function NewProjectPage() {
  const router = useRouter()
  const addProject = useStore((s) => s.addProject)
  const projects = useStore((s) => s.projects)
  const [values, setValues] = useState<ProjectFormValues>(emptyProjectForm())
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit() {
    if (!values.name.trim() || !values.slug.trim()) {
      toast.error("Name and slug are required")
      return
    }
    if (projects.some((p) => p.slug === values.slug.trim())) {
      toast.error("A project with this slug already exists")
      return
    }
    setSubmitting(true)
    try {
      const project = formToProject(values)
      addProject(project)
      toast.success("Project created")
      router.push("/admin/projects")
    } catch {
      toast.error("Failed to create project")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="sm"><Link href="/admin/projects"><ArrowLeft className="w-4 h-4 mr-1" />Back</Link></Button>
        <div>
          <h1 className="text-3xl font-bold">Add Project</h1>
          <p className="text-muted-foreground">Create a new curated investment listing</p>
        </div>
      </div>
      <ProjectForm values={values} onChange={setValues} onSubmit={handleSubmit} submitting={submitting} submitLabel="Create Project" />
    </div>
  )
}
