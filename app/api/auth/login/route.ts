import { NextResponse } from "next/server"
import { z } from "zod"
import { authenticateAdmin, createSessionToken, sessionCookieOptions } from "@/lib/server/auth"
import { clientKey, rateLimit } from "@/lib/server/rate-limit"

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export async function POST(req: Request) {
  const limited = rateLimit(`login:${clientKey(req)}`, 8, 15 * 60 * 1000)
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many attempts. Try again later." },
      { status: 429, headers: { "Retry-After": String("retryAfter" in limited ? limited.retryAfter : 60) } },
    )
  }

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
