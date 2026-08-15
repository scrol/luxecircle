export function isFlushHeroPath(pathname: string | null | undefined) {
  if (!pathname) return false
  if (pathname === "/") return true
  return (
    pathname.startsWith("/india") ||
    pathname.startsWith("/sri-lanka") ||
    pathname.startsWith("/projects/") ||
    pathname === "/how-ai-vetting-works"
  )
}
