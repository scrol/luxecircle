import { NextResponse } from "next/server"
import { z } from "zod"
import { getSession } from "@/lib/server/auth"
import { createProject, listProjects } from "@/lib/server/projects"
import type { InvestmentProject } from "@/lib/luxecircle-data"

const projectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  country: z.enum(["india", "sri-lanka"]),
}).passthrough()

export async function GET() {
  const session = await getSession()
  const projects = await listProjects({ includeUnpublished: Boolean(session) })
  return NextResponse.json({ projects })
}

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = projectSchema.parse(await req.json()) as InvestmentProject
    const project = await createProject(body)
    return NextResponse.json({ project }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Unable to create project" }, { status: 400 })
  }
}
