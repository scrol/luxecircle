import { ProjectView } from "@/components/luxecircle/project-view"
import { getProjectBySlug } from "@/lib/server/projects"
import { notFound } from "next/navigation"

export async function generateMetadata() {
  const project = await getProjectBySlug("chapora-river")
  return {
    title: project?.name || "Chapora Riverside",
    description: project?.tagline,
  }
}

export default async function ChaporaRiverPage() {
  const project = await getProjectBySlug("chapora-river")
  if (!project) notFound()
  return <ProjectView project={project} />
}
