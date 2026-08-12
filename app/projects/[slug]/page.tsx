"use client"

import { ListingCard } from "@/components/luxecircle/listing-card"
import { productToListing } from "@/lib/listings"
import { AiAnalysisDashboard } from "@/components/luxecircle/ai-analysis-dashboard"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { formatPriceINR, formatPricePerSqFt } from "@/lib/luxecircle-data"
import { useProjectBySlug, useStore } from "@/lib/store"
import { Building2, Calendar, Check, MapPin, Percent, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react"
import { useParams } from "next/navigation"

export default function ProjectSlugPage() {
  const params = useParams<{ slug: string }>()
  const hasHydrated = useStore((s) => s.hasHydrated)
  const project = useProjectBySlug(params.slug)

  if (!hasHydrated) {
    return <div className="container py-24 text-center text-muted-foreground">Loading project...</div>
  }

  if (!project) {
    return <div className="container py-24 text-center text-muted-foreground">Project not found.</div>
  }

  const snapshot = [
    { label: "Entry Price", value: formatPricePerSqFt(project.pricePerSqFt), icon: TrendingUp },
    { label: "Market Rate", value: `${formatPricePerSqFt(project.marketPricePerSqFt)}+`, icon: TrendingUp },
    { label: "Possession", value: project.completionTimeline, icon: Calendar },
    { label: "Location", value: project.market, icon: MapPin },
    { label: "Product Types", value: project.productTypes.join(" · ") || "—", icon: Building2 },
    { label: "View", value: project.viewType || "—", icon: MapPin },
    { label: "Amenities", value: project.investmentSnapshot.amenityLevel, icon: Sparkles },
    { label: "AI Vetting", value: project.aiVettingStatus, icon: ShieldCheck },
    { label: "Est. Rental Yield", value: project.estimatedRentalYield, icon: Percent },
    { label: "Location Growth", value: project.locationGrowthScore, icon: MapPin },
    { label: "Amenity Score", value: `${project.amenityScore}/100`, icon: Sparkles },
    { label: "Buyer Profile", value: project.investmentSnapshot.buyerTypes.join(", "), icon: Users },
  ]

  return (
    <div>
      <section className="relative min-h-[75vh] flex items-end overflow-hidden">
        <img src={project.heroImage} alt={project.name} className="absolute inset-0 object-cover w-full h-full" />
        <div className="absolute inset-0 luxe-gradient opacity-85" />
        <div className="container relative z-10 px-4 pb-16 pt-32 text-white">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge className="bg-emerald-600 text-white border-0">{project.aiVettingStatus} by LuxeCircle AI</Badge>
            <Badge className="bg-white/20 text-white border-0">
              {project.country === "india" ? "🇮🇳 India" : "🇱🇰 Sri Lanka"} · {project.region}
            </Badge>
            <Badge className="bg-white/20 text-white border-0">{project.market}</Badge>
          </div>
          {project.formerName && <p className="text-sm text-white/70 mb-1">Formerly: {project.formerName}</p>}
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl mb-4">{project.name}</h1>
          <p className="text-xl text-white/90 max-w-2xl mb-2">{project.tagline}</p>
          <p className="flex items-center gap-2 text-white/70 mb-4"><MapPin className="w-4 h-4" />{project.location}</p>
          <p className="text-lg text-[hsl(38,65%,58%)] font-semibold mb-8">
            From {formatPricePerSqFt(project.pricePerSqFt)} · Market {formatPricePerSqFt(project.marketPricePerSqFt)}+ · {project.completionTimeline} possession
          </p>
          <InvestorCtaGroup projectName={project.name} theme="dark" />
        </div>
      </section>

      <section className="py-12 border-b bg-muted/30">
        <div className="container px-4">
          <h2 className="text-2xl font-bold mb-8">Investment Snapshot</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {snapshot.map((item) => (
              <Card key={item.label}><CardContent className="p-5"><item.icon className="w-5 h-5 text-primary mb-2" /><p className="text-xs uppercase text-muted-foreground">{item.label}</p><p className="font-semibold mt-1 text-sm">{item.value}</p></CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      {project.keyHighlights.length > 0 && (
        <section className="py-16 border-b">
          <div className="container px-4 max-w-4xl">
            <h2 className="text-3xl font-bold mb-8">Project Highlights</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.keyHighlights.map((h, i) => (
                <div key={h} className="flex items-start gap-3 p-4 rounded-lg border bg-background">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">{i + 1}</span>
                  <p className="text-sm">{h}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16"><div className="container px-4 max-w-3xl"><h2 className="text-3xl font-bold mb-6">Why This Project</h2><p className="text-muted-foreground mb-8">{project.description}</p><ul className="space-y-4">{project.whyThisProject.map((p) => (<li key={p} className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />{p}</li>))}</ul></div></section>

      {project.amenities.length > 0 && (
        <section className="py-16 bg-muted/40"><div className="container px-4"><h2 className="text-3xl font-bold mb-2 text-center">Amenities</h2><p className="text-center text-muted-foreground mb-10">{project.investmentSnapshot.amenityLevel}</p><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">{project.amenities.map((a) => (<Card key={a.name}><CardContent className="p-6"><h3 className="font-semibold mb-2">{a.name}</h3><p className="text-sm text-muted-foreground">{a.description}</p></CardContent></Card>))}</div></div></section>
      )}

      {project.products.length > 0 && (
        <section className="py-16">
          <div className="container px-4">
            <h2 className="text-3xl font-bold mb-10 text-center">Product Formats</h2>
            <div className="grid gap-8 sm:grid-cols-2 max-w-4xl mx-auto">
              {project.products.map((product) => (
                <ListingCard key={product.id} item={productToListing(product, project)} />
              ))}
            </div>
          </div>
        </section>
      )}

      <AiAnalysisDashboard project={project} />

      {project.locationIntelligence.length > 0 && (
        <section className="py-16"><div className="container px-4 max-w-3xl"><h2 className="text-3xl font-bold mb-6">Location Intelligence</h2><ul className="space-y-4">{project.locationIntelligence.map((item) => (<li key={item} className="flex items-start gap-3 p-4 rounded-lg bg-muted"><MapPin className="w-5 h-5 text-primary shrink-0" />{item}</li>))}</ul></div></section>
      )}

      {project.gallery.length > 0 && (
        <section className="py-16 bg-muted/40"><div className="container px-4"><h2 className="text-3xl font-bold mb-10 text-center">Project Gallery</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{project.gallery.map((src, i) => (<div key={src} className={`rounded-xl overflow-hidden ${i === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"}`}><img src={src} alt="" className="object-cover w-full h-full" /></div>))}</div></div></section>
      )}

      <section className="py-16 md:py-24 luxe-gradient text-white"><div className="container px-4 text-center max-w-3xl mx-auto"><h2 className="text-3xl font-bold mb-4">Invest with visibility</h2><p className="text-white/75 mb-2">Starting at {formatPricePerSqFt(project.pricePerSqFt)} — {formatPriceINR(project.startingPrice)} entry.</p><p className="text-white/75 mb-8">Request the full investment deck, schedule a site visit, or get an estimated ROI brief.</p><div className="flex flex-wrap justify-center gap-3"><InvestorCtaGroup projectName={project.name} theme="dark" /></div></div></section>
    </div>
  )
}
