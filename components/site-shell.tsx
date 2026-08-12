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
    <div className="min-h-screen bg-background">
      <MainNav />
      <main className="pt-16">{children}</main>
      <footer className="border-t bg-[hsl(222,47%,11%)] text-white">
        <div className="container px-4 py-16">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <p className="text-2xl font-semibold mb-2">{BRAND.name}</p>
              <p className="text-sm text-white/70">{BRAND.tagline}</p>
              <p className="mt-4 text-sm text-white/60">{BRAND.subHeadline}</p>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[hsl(38,65%,58%)]">Platform</h3>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link href="/properties" className="hover:text-white">Properties</Link></li>
                <li><Link href="/listings" className="hover:text-white">AI-Vetted Listings</Link></li>
                <li><Link href="/projects/chapora-river" className="hover:text-white">Chapora River</Link></li>
                <li><Link href="/how-ai-vetting-works" className="hover:text-white">How AI Vetting Works</Link></li>
                <li><Link href="/investment-thesis" className="hover:text-white">Investment Thesis</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[hsl(38,65%,58%)]">Investor Desk</h3>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><a href={`mailto:${BRAND.email}`} className="hover:text-white">{BRAND.email}</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 mt-10 text-sm text-center text-white/50 border-t border-white/10">
            © {new Date().getFullYear()} {BRAND.name}. Curated investment-grade Goa listings.
          </div>
        </div>
      </footer>
    </div>
  )
}
