import { ListingCard } from "@/components/luxecircle/listing-card"
import { productToListing } from "@/lib/listings"
import { AiAnalysisDashboard } from "@/components/luxecircle/ai-analysis-dashboard"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { CHAPORA_RIVER, formatPriceINR } from "@/lib/luxecircle-data"
import { Building2, MapPin, Percent, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react"

export const metadata = { title: "LuxeCircle - Chapora River | AI-Vetted Goa Investment", description: CHAPORA_RIVER.description }

export default function ChaporaRiverPage() {
  const project = CHAPORA_RIVER
  const snapshot = [
    { label: "Product Types", value: project.productTypes.join(" · "), icon: Building2 },
    { label: "View", value: project.viewType, icon: MapPin },
    { label: "Amenity Level", value: project.investmentSnapshot.amenityLevel, icon: Sparkles },
    { label: "AI Vetting", value: project.aiVettingStatus, icon: ShieldCheck },
    { label: "Starting Price", value: formatPriceINR(project.startingPrice), icon: TrendingUp },
    { label: "Est. Rental Yield", value: project.estimatedRentalYield, icon: Percent },
    { label: "Rental Potential", value: project.rentalPotential, icon: Percent },
    { label: "Resale Potential", value: project.resalePotential, icon: TrendingUp },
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
          <Badge className="mb-4 bg-emerald-600 text-white border-0">{project.aiVettingStatus} by LuxeCircle AI</Badge>
          <p className="text-sm text-white/70 mb-1">Formerly: {project.formerName}</p>
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl mb-4">{project.name}</h1>
          <p className="text-xl text-white/90 max-w-2xl mb-2">{project.tagline}</p>
          <p className="flex items-center gap-2 text-white/70 mb-8"><MapPin className="w-4 h-4" />{project.location} · {project.positioning}</p>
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

      <section className="py-16"><div className="container px-4 max-w-3xl"><h2 className="text-3xl font-bold mb-6">Why This Project</h2><p className="text-muted-foreground mb-8">{project.description}</p><ul className="space-y-4">{project.whyThisProject.map((p) => (<li key={p} className="flex items-start gap-3"><ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />{p}</li>))}</ul></div></section>

      <section className="py-16 bg-muted/40"><div className="container px-4"><h2 className="text-3xl font-bold mb-10 text-center">Super Amenity Infrastructure</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">{project.amenities.map((a) => (<Card key={a.name}><CardContent className="p-6"><h3 className="font-semibold mb-2">{a.name}</h3><p className="text-sm text-muted-foreground">{a.description}</p></CardContent></Card>))}</div></div></section>

      <section className="py-16">
        <div className="container px-4">
          <h2 className="text-3xl font-bold mb-10 text-center">Product Formats</h2>
          <div className="grid gap-8 sm:grid-cols-2 max-w-4xl mx-auto">
            {project.products.map((product) => (
              <ListingCard key={product.id} item={productToListing(product)} />
            ))}
          </div>
        </div>
      </section>

      <AiAnalysisDashboard project={project} />

      <section className="py-16"><div className="container px-4 max-w-3xl"><h2 className="text-3xl font-bold mb-6">Location Intelligence</h2><ul className="space-y-4">{project.locationIntelligence.map((item) => (<li key={item} className="flex items-start gap-3 p-4 rounded-lg bg-muted"><MapPin className="w-5 h-5 text-primary shrink-0" />{item}</li>))}</ul></div></section>

      <section className="py-16 bg-muted/40"><div className="container px-4"><h2 className="text-3xl font-bold mb-10 text-center">Project Gallery</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{project.gallery.map((src, i) => (<div key={src} className={`rounded-xl overflow-hidden ${i === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"}`}><img src={src} alt="" className="object-cover w-full h-full" /></div>))}</div></div></section>

      <section className="py-16 md:py-24 luxe-gradient text-white"><div className="container px-4 text-center max-w-3xl mx-auto"><h2 className="text-3xl font-bold mb-4">Invest with visibility</h2><p className="text-white/75 mb-8">Request the full investment deck, schedule a site visit, or get an estimated ROI brief.</p><div className="flex flex-wrap justify-center gap-3"><InvestorCtaGroup projectName={project.name} theme="dark" /></div></div></section>
    </div>
  )
}
