"use client"

import { ListingCard } from "@/components/luxecircle/listing-card"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getCountry } from "@/lib/countries-data"
import { formatPricePerSqFt } from "@/lib/luxecircle-data"
import { projectToListing } from "@/lib/listings"
import { useProjects, useProjectBySlug } from "@/lib/store"
import { ArrowRight, Check, MapPin, ShieldCheck, Sparkles, TrendingUp } from "lucide-react"
import Link from "next/link"

const country = getCountry("india")!

export default function IndiaPage() {
  const projects = useProjects().filter((p) => p.country === "india")
  const featured = useProjectBySlug("chapora-river") ?? projects[0]

  return (
    <div>
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <img src={country.heroImage} alt="Goa riverside" className="absolute inset-0 object-cover w-full h-full" />
        <div className="absolute inset-0 luxe-gradient opacity-85" />
        <div className="container relative z-10 px-4 pb-16 pt-32 text-white">
          <Badge className="mb-4 bg-white/20 text-white border-0">{country.flag} LuxeCircle India</Badge>
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl mb-4 max-w-3xl">{country.headline}</h1>
          <p className="text-lg text-white/80 max-w-2xl mb-8">{country.subHeadline}</p>
          <div className="flex flex-wrap gap-3">
            {featured && (
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href={`/projects/${featured.slug}`}>View {featured.name} <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            )}
            <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
              <Link href="/listings?country=india">All India Listings</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 border-b">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-2">Active Market</p>
            <h2 className="text-3xl font-bold">Goa — North Goa, Siolim Corridor</h2>
            <p className="mt-4 text-muted-foreground">LuxeCircle India currently lists curated projects in Goa. More Indian markets coming soon.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 max-w-3xl mx-auto">
            {country.markets.map((m) => (
              <Card key={m.slug}><CardContent className="p-5 text-center">
                <MapPin className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="font-semibold">{m.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{m.description}</p>
              </CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      {featured && (
        <section className="py-16 bg-muted/40">
          <div className="container px-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
              <div>
                <Badge className="mb-3 bg-emerald-600 text-white border-0">Featured Project</Badge>
                <h2 className="text-3xl font-bold">{featured.name}</h2>
                <p className="text-muted-foreground mt-2">{featured.tagline}</p>
              </div>
              <Link href={`/projects/${featured.slug}`}><Button className="gap-2">Full Project Page <ArrowRight className="w-4 h-4" /></Button></Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
              <Card><CardContent className="p-5"><TrendingUp className="w-5 h-5 text-primary mb-2" /><p className="text-xs text-muted-foreground">Starting Price</p><p className="font-bold">{formatPricePerSqFt(featured.pricePerSqFt)}</p><p className="text-xs text-emerald-600 mt-1">vs {formatPricePerSqFt(featured.marketPricePerSqFt)} market</p></CardContent></Card>
              <Card><CardContent className="p-5"><Sparkles className="w-5 h-5 text-primary mb-2" /><p className="text-xs text-muted-foreground">Amenities</p><p className="font-bold">{featured.investmentSnapshot.amenityLevel}</p></CardContent></Card>
              <Card><CardContent className="p-5"><ShieldCheck className="w-5 h-5 text-primary mb-2" /><p className="text-xs text-muted-foreground">Possession</p><p className="font-bold">{featured.completionTimeline}</p></CardContent></Card>
              <Card><CardContent className="p-5"><MapPin className="w-5 h-5 text-primary mb-2" /><p className="text-xs text-muted-foreground">Location</p><p className="font-bold">{featured.market}</p></CardContent></Card>
            </div>

            <h3 className="text-xl font-bold mb-6">Project Highlights</h3>
            <div className="grid gap-3 sm:grid-cols-2 max-w-4xl">
              {featured.keyHighlights.map((h) => (
                <div key={h} className="flex items-start gap-3 p-4 rounded-lg border bg-background">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm">{h}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="container px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">India Listings</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {projects.map((p) => (
              <ListingCard key={p.id} item={projectToListing(p)} />
            ))}
            {projects.length === 0 && (
              <p className="col-span-full text-center text-muted-foreground">No India projects listed yet.</p>
            )}
          </div>
        </div>
      </section>

      {featured && (
        <section className="py-16 luxe-gradient text-white">
          <div className="container px-4 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Invest in Goa with visibility</h2>
            <p className="text-white/75 mb-8">Request the investment deck, schedule a site visit, or get an ROI estimate.</p>
            <InvestorCtaGroup projectName={featured.name} theme="dark" />
          </div>
        </section>
      )}
    </div>
  )
}
