"use client"

import { ProjectForm } from "@/components/admin/project-form"
import { Button } from "@/components/ui/button"
import { emptyProjectForm, formToProject, type ProjectFormValues } from "@/lib/project-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

export default function NewProjectPage() {
  const router = useRouter()
  const [values, setValues] = useState<ProjectFormValues>(emptyProjectForm())
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit() {
    if (!values.name.trim() || !values.slug.trim()) {
      toast.error("Name and slug are required")
      return
    }
    setSubmitting(true)
    try {
      const project = formToProject(values)
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || "Failed")
      toast.success("Project created")
      router.push("/admin/projects")
      router.refresh()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create project")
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
          <h1 className="font-display text-3xl tracking-tight">Add project</h1>
          <p className="text-muted-foreground">Publish a curated investment listing</p>
        </div>
      </div>
      <ProjectForm values={values} onChange={setValues} onSubmit={handleSubmit} submitting={submitting} submitLabel="Create project" />
    </div>
  )
}
