"use client"

import { MainNav } from "@/components/main-nav"
import { BRAND } from "@/lib/luxecircle-data"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")

  if (isAdmin) return <>{children}</>

  return (
    <div className="min-h-screen">
      <MainNav />
      <main id="main">{children}</main>
      <footer className="border-t border-white/10 bg-[hsl(210,28%,7%)] text-white">
        <div className="container px-4 py-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-3xl tracking-tight">{BRAND.name}</p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">{BRAND.subHeadline}</p>
            </div>
            <div className="md:col-span-3">
              <p className="eyebrow !text-[hsl(36,30%,62%)]">Markets</p>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li><Link href="/india" className="transition-colors hover:text-white">India · Goa</Link></li>
                <li><Link href="/sri-lanka" className="transition-colors hover:text-white">Sri Lanka</Link></li>
                <li><Link href="/listings" className="transition-colors hover:text-white">All listings</Link></li>
                <li><Link href="/projects/chapora-river" className="transition-colors hover:text-white">Chapora Riverside</Link></li>
              </ul>
            </div>
            <div className="md:col-span-4">
              <p className="eyebrow !text-[hsl(36,30%,62%)]">Investor desk</p>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li><Link href="/how-ai-vetting-works" className="transition-colors hover:text-white">How AI vetting works</Link></li>
                <li><Link href="/contact" className="transition-colors hover:text-white">Contact</Link></li>
                <li><a href={`mailto:${BRAND.email}`} className="transition-colors hover:text-white">{BRAND.email}</a></li>
                <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link></li>
                <li><Link href="/terms" className="transition-colors hover:text-white">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
            <p>Estimates are indicative. Independent legal & financial diligence advised.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
