import { FeaturedListings } from "@/components/luxecircle/featured-listings"
import { SearchForm } from "@/components/luxecircle/search-form"
import { HeroCtas } from "@/components/luxecircle/cta-buttons"
import { CountrySelector } from "@/components/luxecircle/country-selector"
import { ContactForm } from "@/components/contact-form"
import { Button } from "@/components/ui/button"
import { BRAND, WHY_LUXECIRCLE } from "@/lib/luxecircle-data"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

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
        <div className="container relative z-10 px-4 pb-16 pt-32 text-white md:pb-24">
          <p className="animate-fade-up font-display text-5xl tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            {BRAND.name}
          </p>
          <h1 className="animate-fade-up mt-6 max-w-xl font-display text-3xl leading-tight tracking-tight text-white/95 sm:text-4xl md:text-5xl" style={{ animationDelay: "120ms" }}>
            {BRAND.heroHeadline}
          </h1>
          <p className="animate-fade-up prose-muted mt-5 max-w-md !text-white/75" style={{ animationDelay: "220ms" }}>
            {BRAND.subHeadline}
          </p>
          <div className="animate-fade-up mt-10" style={{ animationDelay: "320ms" }}>
            <HeroCtas />
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-border/70">
        <div className="container px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">Markets</p>
            <h2 className="display-title mt-3">India or Sri Lanka.</h2>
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
            <p className="prose-muted mt-4">We surface risk, pricing, and yield signals before a project earns a place on this platform.</p>
          </div>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_LUXECIRCLE.slice(0, 6).map((item) => (
              <div key={item.title} className="border-t border-border pt-6">
                <h3 className="font-display text-xl tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="eyebrow">Search</p>
            <h2 className="display-title mt-3">Find your next holding.</h2>
          </div>
          <div className="mx-auto max-w-4xl border border-border/80 bg-white/70 p-4 backdrop-blur md:p-6">
            <Suspense fallback={<div className="h-24 animate-pulse rounded bg-muted" />}>
              <SearchForm />
            </Suspense>
          </div>
        </div>
      </section>

      <FeaturedListings />

      <section className="relative overflow-hidden py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-[hsl(210,28%,8%)]" />
        <div className="container relative z-10 mx-auto max-w-2xl px-4 text-center">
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
              <p className="prose-muted mt-4">
                Request a deck, an ROI view, or a site visit. We respond with clarity — not a brochure dump.
              </p>
            </div>
            <div className="border border-border/80 bg-white/80 p-6 backdrop-blur md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
