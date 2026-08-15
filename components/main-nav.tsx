"use client"

import { Button } from "@/components/ui/button"
import { BrandMark } from "@/components/luxecircle/ornaments"
import { BRAND } from "@/lib/luxecircle-data"
import { isFlushHeroPath } from "@/lib/nav"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

const NAV = [
  { href: "/india", label: "India" },
  { href: "/sri-lanka", label: "Sri Lanka" },
  { href: "/listings", label: "Listings" },
  { href: "/projects/chapora-river", label: "Chapora" },
  { href: "/how-ai-vetting-works", label: "Vetting" },
  { href: "/contact", label: "Contact" },
]

export function MainNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")
  const overDarkHero = !scrolled && !open && isFlushHeroPath(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  if (isAdmin) return null

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open || !overDarkHero
            ? "border-b border-border/70 bg-background/95 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="container flex h-16 items-center justify-between px-4 md:h-20">
          <Link href="/" className="group flex items-center gap-2.5" aria-label={`${BRAND.name} home`}>
            <BrandMark light={Boolean(overDarkHero)} className="h-8 w-8" />
            <span
              className={`font-display text-2xl tracking-tight md:text-[1.75rem] ${
                overDarkHero ? "text-white" : "text-foreground"
              }`}
            >
              {BRAND.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV.map((l) => {
              const active = pathname === l.href || (l.href !== "/" && pathname?.startsWith(l.href))
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-[13px] font-semibold tracking-[0.04em] transition-colors ${
                    overDarkHero
                      ? active
                        ? "text-white"
                        : "text-white hover:text-white/90"
                      : active
                        ? "text-foreground"
                        : "text-foreground hover:text-primary"
                  }`}
                >
                  {l.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="default" className="hidden rounded-sm px-5 md:inline-flex">
              <Link href="/contact">Speak with us</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`lg:hidden ${overDarkHero ? "text-white hover:bg-white/10 hover:text-white" : ""}`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {open && (
        <div id="mobile-nav" className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl lg:hidden" role="dialog" aria-modal="true">
          <div className="container flex h-full flex-col px-4 pb-10 pt-24">
            <nav className="flex flex-col gap-6" aria-label="Mobile">
              {NAV.map((l) => (
                <Link key={l.href} href={l.href} className="font-display text-3xl tracking-tight" onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto">
              <Button asChild size="lg" className="w-full rounded-sm">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  Speak with us
                </Link>
              </Button>
              <p className="mt-4 text-center text-sm text-muted-foreground">{BRAND.tagline}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
