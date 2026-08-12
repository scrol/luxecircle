"use client"

import { Button } from "@/components/ui/button"
import { BRAND } from "@/lib/luxecircle-data"
import { Menu, Sparkles, X, Brain } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const NAV = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/listings", label: "AI-Vetted Listings" },
  { href: "/projects/chapora-river", label: "Chapora River" },
  { href: "/how-ai-vetting-works", label: "How AI Vetting Works" },
  { href: "/investment-thesis", label: "Investment Thesis" },
  { href: "/contact", label: "Contact" },
]

export function MainNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")
  if (isAdmin) return null

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <div className="flex h-8 w-8 items-center justify-center rounded-md luxe-gradient">
              <Sparkles className="h-4 w-4 text-[hsl(38,65%,58%)]" />
            </div>
            <span className="hidden sm:inline">{BRAND.name}</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden md:inline-flex bg-rose-500 hover:bg-rose-600">
              <Link href="/how-ai-vetting-works">
                <Brain className="w-4 h-4 mr-2" />
                Get AI Insights
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></Button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 bg-background lg:hidden">
          <div className="container flex flex-col h-full p-4">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="font-semibold flex items-center gap-2" onClick={() => setOpen(false)}><Sparkles className="h-5 w-5 text-primary" />{BRAND.name}</Link>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)}><X className="h-5 w-5" /></Button>
            </div>
            <nav className="flex flex-col gap-6 py-8">
              {NAV.map((l) => (<Link key={l.href} href={l.href} className="text-xl font-medium" onClick={() => setOpen(false)}>{l.label}</Link>))}
              <Button asChild size="lg" className="bg-rose-500 hover:bg-rose-600">
                <Link href="/how-ai-vetting-works" onClick={() => setOpen(false)}>Get AI Insights</Link>
              </Button>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
