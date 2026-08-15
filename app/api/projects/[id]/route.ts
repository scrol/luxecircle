import { NextResponse } from "next/server"
import { getSession } from "@/lib/server/auth"
import { deleteProject, getProjectById, updateProject } from "@/lib/server/projects"
import type { InvestmentProject } from "@/lib/luxecircle-data"

type Ctx = { params: { id: string } }

export async function GET(_req: Request, { params }: Ctx) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const project = await getProjectById(params.id)
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json({ project })
}

export async function PUT(req: Request, { params }: Ctx) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = (await req.json()) as InvestmentProject
    if (!body?.name || !body?.slug) {
      return NextResponse.json({ error: "Name and slug are required" }, { status: 400 })
    }
    const project = await updateProject(params.id, { ...body, id: params.id })
    return NextResponse.json({ project })
  } catch (err) {
    if (err instanceof Error && err.message === "SLUG_TAKEN") {
      return NextResponse.json({ error: "Another project already uses this slug" }, { status: 409 })
    }
    console.error(err)
    return NextResponse.json({ error: "Unable to update project" }, { status: 400 })
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    await deleteProject(params.id)
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Unable to delete project" }, { status: 400 })
  }
}
