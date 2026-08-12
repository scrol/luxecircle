import { ProjectView } from "@/components/luxecircle/project-view"
import { getProjectBySlug, listProjects } from "@/lib/server/projects"
import { notFound, redirect } from "next/navigation"

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  const projects = await listProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const project = await getProjectBySlug(params.slug)
  return {
    title: project?.name || "Project",
    description: project?.tagline,
  }
}

export default async function ProjectSlugPage({ params }: Props) {
  if (params.slug === "chapora-river") redirect("/projects/chapora-river")
  const project = await getProjectBySlug(params.slug)
  if (!project) notFound()
  return <ProjectView project={project} />
}
