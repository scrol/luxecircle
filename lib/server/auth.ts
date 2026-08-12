import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/db"
import {
  SESSION_COOKIE,
  createSessionToken,
  sessionCookieOptions,
  verifySessionToken,
  type SessionUser,
} from "@/lib/server/session"

export { SESSION_COOKIE, createSessionToken, sessionCookieOptions, verifySessionToken }
export type { SessionUser }

export async function getSession(): Promise<SessionUser | null> {
  const token = cookies().get(SESSION_COOKIE)?.value
  if (!token) return null
  return verifySessionToken(token)
}

export async function requireSession(): Promise<SessionUser> {
  const session = await getSession()
  if (!session) throw new Error("UNAUTHORIZED")
  return session
}

export async function authenticateAdmin(email: string, password: string): Promise<SessionUser | null> {
  const user = await prisma.adminUser.findUnique({ where: { email: email.trim().toLowerCase() } })
  if (!user) return null
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return null
  return { id: user.id, email: user.email, name: user.name, role: "admin" }
}
