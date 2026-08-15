import { NextResponse } from "next/server"
import { z } from "zod"
import { getSession } from "@/lib/server/auth"
import { prisma } from "@/lib/db"

const schema = z.object({
  status: z.enum(["new", "contacted", "closed"]),
})

type Ctx = { params: { id: string } }

export async function PATCH(req: Request, { params }: Ctx) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = schema.parse(await req.json())
    const lead = await prisma.lead.update({
      where: { id: params.id },
      data: { status: body.status },
    })
    return NextResponse.json({ lead })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Unable to update lead" }, { status: 400 })
  }
}
