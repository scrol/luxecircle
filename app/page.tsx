import { FeaturedListings } from "@/components/luxecircle/featured-listings"
import { HomeSearch } from "@/components/luxecircle/home-search"
import { HeroCtas } from "@/components/luxecircle/cta-buttons"
import { CountrySelector } from "@/components/luxecircle/country-selector"
import { ContactForm } from "@/components/contact-form"
import { BrandMark, HeroGeometry, IconWell, MeshGlow, OrnamentDivider, toneAt } from "@/components/luxecircle/ornaments"
import { Button } from "@/components/ui/button"
import { BRAND, WHY_LUXECIRCLE } from "@/lib/luxecircle-data"
import {
  ArrowRight,
  BarChart3,
  FileSearch,
  FileCheck,
  Mail,
  MapPinned,
  MessageCircle,
  Percent,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

const WHY_ICONS = [FileSearch, BarChart3, Percent, MapPinned, FileCheck, Sparkles] as const

const STATS = [
  { label: "Markets", value: "India & Sri Lanka" },
  { label: "Vetting layers", value: "8-point AI review" },
  { label: "Format", value: "Studios & 1BHKs" },
]

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2400&auto=format&fit=crop"
          alt="Chapora riverside living in North Goa"
          fill
          priority
          className="object-cover animate-ken"
          sizes="100vw"
        />
        <div className="absolute inset-0 luxe-gradient" />
        <div className="luxe-dots pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay" />
        <HeroGeometry className="right-[-6%] top-[18%] hidden h-[42vw] max-h-[520px] w-[42vw] max-w-[520px] lg:block" />
        <div className="container relative z-10 px-4 pb-16 pt-32 text-white md:pb-24">
          <div className="animate-fade-up flex items-center gap-3">
            <BrandMark light className="h-10 w-10 text-lg" />
            <OrnamentDivider light className="max-w-[140px]" />
          </div>
          <p className="animate-fade-up mt-6 font-display text-5xl tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            {BRAND.name}
          </p>
          <h1
            className="animate-fade-up mt-6 max-w-xl font-display text-3xl leading-tight tracking-tight text-white/95 sm:text-4xl md:text-5xl"
            style={{ animationDelay: "120ms" }}
          >
            {BRAND.heroHeadline}
          </h1>
          <p
            className="animate-fade-up prose-muted mt-5 max-w-md !text-white/75"
            style={{ animationDelay: "220ms" }}
          >
            {BRAND.subHeadline}
          </p>
          <div className="animate-fade-up mt-10" style={{ animationDelay: "320ms" }}>
            <HeroCtas />
          </div>
          <dl className="animate-fade-up mt-14 grid max-w-2xl gap-6 border-t border-white/20 pt-6 sm:grid-cols-3" style={{ animationDelay: "420ms" }}>
            {STATS.map((item) => (
              <div key={item.label}>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-white/50">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium text-white/85">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-pad border-b border-border/70">
        <div className="container px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">Markets</p>
            <h2 className="display-title mt-3">India or Sri Lanka.</h2>
            <OrnamentDivider className="mx-auto mt-6 max-w-[180px]" />
            <p className="prose-muted mt-4">One platform. Two countries. Choose the market that matches your intent.</p>
          </div>
          <CountrySelector />
        </div>
      </section>

      <section className="section-pad border-b border-border/70">
        <div className="container px-4">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="eyebrow">Why {BRAND.name}</p>
            <h2 className="display-title mt-3 text-balance">Intelligence before capital.</h2>
            <OrnamentDivider className="mx-auto mt-6 max-w-[180px]" />
            <p className="prose-muted mt-4">We surface risk, pricing, and yield signals before a project earns a place on this platform.</p>
          </div>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_LUXECIRCLE.slice(0, 6).map((item, i) => {
              const Icon = WHY_ICONS[i] ?? Sparkles
              return (
                <div key={item.title} className="border-t border-border pt-6">
                  <IconWell icon={Icon} tone={toneAt(i)} />
                  <h3 className="mt-5 font-display text-xl tracking-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="eyebrow">Search</p>
            <h2 className="display-title mt-3">Find your next holding.</h2>
            <OrnamentDivider className="mx-auto mt-6 max-w-[180px]" />
          </div>
          <div className="luxe-panel mx-auto max-w-4xl p-4 md:p-6">
            <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <Search className="h-3.5 w-3.5 text-primary" />
              Inventory search
            </div>
            <Suspense fallback={<div className="h-24 animate-pulse rounded bg-muted" />}>
              <HomeSearch />
            </Suspense>
          </div>
        </div>
      </section>

      <FeaturedListings />

      <section className="relative overflow-hidden py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-[hsl(210,28%,8%)]" />
        <MeshGlow />
        <HeroGeometry className="left-[-10%] top-[-20%] hidden h-[28rem] w-[28rem] md:block" />
        <div className="container relative z-10 mx-auto max-w-2xl px-4 text-center">
          <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-white/20 bg-white/5">
            <ShieldCheck className="h-7 w-7 text-[hsl(36,35%,68%)]" strokeWidth={1.5} />
          </span>
          <p className="eyebrow !text-[hsl(36,30%,62%)]">Process</p>
          <h2 className="display-title mt-3">How AI vetting works</h2>
          <p className="mt-5 text-base text-white/70 md:text-lg">
            Legal irregularities, market benchmarks, rental yield, location growth, amenity scoring, and resale potential — before a project enters our curated layer.
          </p>
          <Link href="/how-ai-vetting-works" className="mt-10 inline-flex">
            <Button size="lg" variant="outline" className="rounded-sm border-white/25 bg-transparent text-white hover:bg-white/10">
              See the framework <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <section id="contact" className="section-pad">
        <div className="container px-4">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <p className="eyebrow">Investor desk</p>
              <h2 className="display-title mt-3">Speak with {BRAND.name}</h2>
              <OrnamentDivider className="mt-6 max-w-[140px]" />
              <p className="prose-muted mt-4">
                Request a deck, an ROI view, or a site visit. We respond with clarity — not a brochure dump.
              </p>
              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-center gap-3 text-muted-foreground">
                  <IconWell icon={Mail} tone="sky" size="sm" />
                  Deck and ROI brief by email
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <IconWell icon={MessageCircle} tone="emerald" size="sm" />
                  WhatsApp desk for site visits
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <IconWell icon={ShieldCheck} tone="indigo" size="sm" />
                  Only AI-vetted inventory
                </li>
              </ul>
            </div>
            <div className="luxe-panel p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
