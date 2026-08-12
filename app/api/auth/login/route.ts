import { NextResponse } from "next/server"
import { z } from "zod"
import { authenticateAdmin, createSessionToken, sessionCookieOptions } from "@/lib/server/auth"

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export async function POST(req: Request) {
  try {
    const body = schema.parse(await req.json())
    const user = await authenticateAdmin(body.email, body.password)
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }
    const token = await createSessionToken(user)
    const res = NextResponse.json({ user: { email: user.email, name: user.name } })
    res.cookies.set(sessionCookieOptions(token))
    return res
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }
    console.error(err)
    return NextResponse.json({ error: "Unable to sign in" }, { status: 500 })
  }
}
