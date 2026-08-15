import { ListingCard } from "@/components/luxecircle/listing-card"
import { productToListing } from "@/lib/listings"
import { AiAnalysisDashboard } from "@/components/luxecircle/ai-analysis-dashboard"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { ProjectDetailPanels } from "@/components/luxecircle/project-detail-panels"
import { Badge } from "@/components/ui/badge"
import { formatPriceINR, formatPricePerSqFt, type InvestmentProject } from "@/lib/luxecircle-data"
import { getProjectListingDetail } from "@/lib/project-detail-data"
import { BrandMark, HeroGeometry, IconWell, OrnamentDivider, TONE } from "@/components/luxecircle/ornaments"
import { amenityVisual, locationVisual, featureVisual } from "@/lib/visual-icons"
import { Award, Calendar, Compass, IndianRupee, LayoutGrid, MapPin, Percent, ShieldCheck, Sparkles, Trees, TrendingUp, Users } from "lucide-react"
import Image from "next/image"

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2070&auto=format&fit=crop"

export function ProjectView({ project }: { project: InvestmentProject }) {
  const detail = getProjectListingDetail(project)
  const snapshot = [
    { label: "Entry price", value: formatPricePerSqFt(project.pricePerSqFt), icon: IndianRupee, tone: "amber" as const },
    { label: "Market rate", value: `${formatPricePerSqFt(project.marketPricePerSqFt)}+`, icon: IndianRupee, tone: "rose" as const },
    { label: "Possession", value: project.completionTimeline, icon: Calendar, tone: "cyan" as const },
    { label: "Location", value: project.market, icon: MapPin, tone: "indigo" as const },
    { label: "Formats", value: project.productTypes.join(" · ") || "—", icon: LayoutGrid, tone: "violet" as const },
    { label: "View", value: project.viewType || "—", icon: Compass, tone: "sky" as const },
    { label: "Amenities", value: project.investmentSnapshot.amenityLevel, icon: Trees, tone: "amber" as const },
    { label: "AI vetting", value: project.aiVettingStatus, icon: ShieldCheck, tone: "emerald" as const },
    { label: "Est. yield", value: project.estimatedRentalYield, icon: Percent, tone: "teal" as const },
    { label: "Growth", value: project.locationGrowthScore, icon: TrendingUp, tone: "emerald" as const },
    { label: "Amenity score", value: `${project.amenityScore}/100`, icon: Award, tone: "brass" as const },
    { label: "Buyers", value: project.investmentSnapshot.buyerTypes.join(", "), icon: Users, tone: "indigo" as const },
  ]

  return (
    <div>
      <section className="relative flex min-h-[78vh] items-end overflow-hidden">
        <Image src={project.heroImage || FALLBACK_IMAGE} alt={project.name} fill priority className="object-cover animate-ken" sizes="100vw" />
        <div className="absolute inset-0 luxe-gradient" />
        <HeroGeometry className="right-[-8%] top-[12%] hidden h-[380px] w-[380px] lg:block" />
        <div className="container relative z-10 px-4 pb-16 pt-32 text-white">
          <BrandMark light className="mb-5 h-9 w-9" />
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge className="rounded-sm border-0 bg-emerald-700 text-white">{project.aiVettingStatus}</Badge>
            <Badge className="rounded-sm border-0 bg-white/15 text-white">
              {project.country === "india" ? "India" : "Sri Lanka"} · {project.region}
            </Badge>
            <Badge className="rounded-sm border-0 bg-white/15 text-white">{project.market}</Badge>
          </div>
          {project.formerName && <p className="mb-1 text-sm text-white/65">Formerly {project.formerName}</p>}
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl md:text-6xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">{project.tagline}</p>
          <p className="mt-3 flex items-center gap-2 text-white/65">
            <MapPin className="h-4 w-4" />
            {project.location}
          </p>
          <p className="mt-6 text-lg font-medium text-[hsl(36,35%,68%)]">
            From {formatPricePerSqFt(project.pricePerSqFt)} · Market {formatPricePerSqFt(project.marketPricePerSqFt)}+ · {project.completionTimeline} possession
          </p>
          <div className="mt-8">
            <InvestorCtaGroup projectName={project.name} theme="dark" />
          </div>
        </div>
      </section>

      <section className="border-b bg-white/50 py-14">
        <div className="container px-4">
          <p className="eyebrow">Snapshot</p>
          <h2 className="display-title mt-3">Investment at a glance</h2>
          <OrnamentDivider className="mb-10 mt-5 max-w-[140px]" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {snapshot.map((item) => (
              <div key={item.label} className="flex items-start gap-3 border-t border-border pt-4">
                <IconWell icon={item.icon} tone={item.tone} size="sm" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{item.label}</p>
                  <p className="mt-1.5 text-sm font-medium leading-snug">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectDetailPanels project={project} detail={detail} />
      <section className="section-pad border-b">
        <div className="container max-w-4xl px-4">
          <h2 className="display-title mb-8">Highlights</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.keyHighlights.map((h, i) => {
              const visual = featureVisual(h, i)
              return (
                <div
                  key={h}
                  className={`flex items-start gap-3 rounded-2xl border bg-gradient-to-br p-4 shadow-sm ${TONE[visual.tone].soft}`}
                >
                  <IconWell icon={visual.icon} tone={visual.tone} size="sm" />
                  <p className="pt-0.5 text-sm leading-relaxed">{h}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-pad border-b">
        <div className="container max-w-3xl px-4">
          <h2 className="display-title mb-6">Why this project</h2>
          <p className="prose-muted mb-8">{project.description}</p>
          <ul className="space-y-3">
            {project.whyThisProject.map((p, i) => {
              const visual = featureVisual(p, i)
              return (
                <li
                  key={p}
                  className={`flex items-start gap-4 rounded-2xl border bg-gradient-to-br p-4 shadow-sm ${TONE[visual.tone].soft}`}
                >
                  <IconWell icon={visual.icon} tone={visual.tone} />
                  <span className="pt-2">{p}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section-pad border-b bg-muted/30">
        <div className="container px-4">
          <div className="mb-2 flex justify-center">
            <IconWell icon={Sparkles} tone="amber" size="lg" />
          </div>
          <h2 className="display-title mb-2 text-center">Amenities</h2>
          <p className="mb-10 text-center text-muted-foreground">{project.investmentSnapshot.amenityLevel}</p>
          <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.amenities.map((a, i) => {
              const visual = amenityVisual(a.name, i)
              return (
                <div
                  key={a.name}
                  className={`rounded-2xl border bg-gradient-to-br p-5 shadow-sm ${TONE[visual.tone].soft}`}
                >
                  <IconWell icon={visual.icon} tone={visual.tone} />
                  <h3 className="mt-4 font-medium">{a.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{a.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {project.products.length > 0 && (
        <section className="section-pad border-b">
          <div className="container px-4">
            <h2 className="display-title mb-10 text-center">Formats</h2>
            <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
              {project.products.map((product) => (
                <ListingCard key={product.id} item={productToListing(product, project)} />
              ))}
            </div>
          </div>
        </section>
      )}

      <AiAnalysisDashboard project={project} />

      <section className="section-pad border-b">
        <div className="container max-w-3xl px-4">
          <IconWell icon={Compass} tone="indigo" size="lg" />
          <h2 className="display-title mt-4 mb-8">Location intelligence</h2>
          <ul className="space-y-3">
            {project.locationIntelligence.map((item, i) => {
              const visual = locationVisual(item, i)
              return (
                <li
                  key={item}
                  className={`flex items-start gap-4 rounded-2xl border bg-gradient-to-br p-4 shadow-sm ${TONE[visual.tone].soft}`}
                >
                  <IconWell icon={visual.icon} tone={visual.tone} />
                  <span className="pt-2 text-sm leading-relaxed">{item}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="section-pad border-b bg-muted/30">
          <div className="container px-4">
            <h2 className="display-title mb-10 text-center">Gallery</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((src, i) => (
                <div key={`${src}-${i}`} className={`relative overflow-hidden ${i === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"}`}>
                  <Image src={src} alt={`${project.name} gallery ${i + 1}`} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[hsl(210,28%,8%)] py-20 text-white md:py-28">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="display-title">Invest with visibility</h2>
          <p className="mt-4 text-white/70">
            Starting at {formatPricePerSqFt(project.pricePerSqFt)} — {formatPriceINR(project.startingPrice)} entry.
          </p>
          <p className="mt-2 text-white/70">Request the deck, schedule a visit, or ask for an ROI brief.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <InvestorCtaGroup projectName={project.name} theme="dark" />
          </div>
        </div>
      </section>
    </div>
  )
}
