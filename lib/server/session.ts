import { SignJWT, jwtVerify } from "jose"

export const SESSION_COOKIE = "lc_session"

export type SessionUser = {
  id: string
  email: string
  name: string
  role: "admin"
}

function secretKey() {
  const secret = process.env.AUTH_SECRET
  if (!secret || secret.length < 16) {
    return new TextEncoder().encode("luxecircle-dev-secret-change-me")
  }
  return new TextEncoder().encode(secret)
}

export async function createSessionToken(user: SessionUser) {
  return new SignJWT({ ...user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey())
}

export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey())
    if (!payload.email || !payload.id) return null
    return {
      id: String(payload.id),
      email: String(payload.email),
      name: String(payload.name || "Admin"),
      role: "admin",
    }
  } catch {
    return null
  }
}

export function sessionCookieOptions(token: string) {
  return {
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  }
}
