import { ContactForm } from "@/components/contact-form"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getCountry } from "@/lib/countries-data"
import { BRAND, whatsappLink } from "@/lib/luxecircle-data"
import { ArrowRight, Check, Home, Leaf, Mountain, Sun, TrendingUp, Waves } from "lucide-react"
import Link from "next/link"

const country = getCountry("sri-lanka")!

const SEGMENT_ICONS = {
  retirement: Sun,
  "growth-investment": TrendingUp,
}

const RETIREMENT_TYPES = [
  { icon: Waves, label: "Beachside Villas", desc: "South coast & east coast waterfront living" },
  { icon: Mountain, label: "Hill Station Retreats", desc: "Cool-climate homes in Kandy & Nuwara Eliya" },
  { icon: Leaf, label: "Farmhouse Estates", desc: "Spacious rural properties with land" },
  { icon: Home, label: "Ready Move-In Homes", desc: "Furnished, turnkey with management support" },
]

export const metadata = {
  title: "Sri Lanka | LuxeCircle — Retirement & Investment Properties",
  description: country.subHeadline,
}

export default function SriLankaPage() {
  return (
    <div>
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <img src={country.heroImage} alt="Sri Lanka coastline" className="absolute inset-0 object-cover w-full h-full" />
        <div className="absolute inset-0 luxe-gradient opacity-85" />
        <div className="container relative z-10 px-4 pb-16 pt-32 text-white">
          <Badge className="mb-4 bg-white/20 text-white border-0">{country.flag} LuxeCircle Sri Lanka</Badge>
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl mb-4 max-w-3xl">{country.headline}</h1>
          <p className="text-lg text-white/80 max-w-2xl mb-8">{country.subHeadline}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <a href={whatsappLink(`Hi ${BRAND.name}, I'm interested in Sri Lanka retirement properties.`)} target="_blank" rel="noopener noreferrer">
                Retirement Enquiry <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
              <a href={whatsappLink(`Hi ${BRAND.name}, I'm interested in Sri Lanka investment properties.`)} target="_blank" rel="noopener noreferrer">
                Investment Enquiry
              </a>
            </Button>
          </div>
        </div>
      </section>

      {country.segments.map((segment) => {
        const Icon = SEGMENT_ICONS[segment.slug as keyof typeof SEGMENT_ICONS] ?? Home
        return (
          <section key={segment.slug} className={`py-16 ${segment.slug === "growth-investment" ? "bg-muted/40" : ""}`}>
            <div className="container px-4 max-w-5xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <Icon className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-sm font-medium uppercase tracking-widest text-primary">{segment.tagline}</p>
                  <h2 className="text-3xl font-bold">{segment.title}</h2>
                </div>
              </div>
              <p className="text-muted-foreground mb-8 max-w-3xl">{segment.description}</p>

              <div className="grid gap-3 sm:grid-cols-2 mb-8">
                {segment.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3 p-4 rounded-lg border bg-background">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm">{h}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {segment.propertyTypes.map((t) => (
                  <Badge key={t} variant="secondary" className="px-3 py-1">{t}</Badge>
                ))}
              </div>

              <Button asChild>
                <a href={whatsappLink(`Hi ${BRAND.name}, I'd like to explore Sri Lanka ${segment.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">
                  {segment.ctaLabel} <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          </section>
        )
      })}

      <section className="py-16 border-t">
        <div className="container px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Retirement Property Formats</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {RETIREMENT_TYPES.map((t) => (
              <Card key={t.label}><CardContent className="p-6 text-center">
                <t.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="font-semibold mb-1">{t.label}</p>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
              </CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/40">
        <div className="container px-4">
          <h2 className="text-3xl font-bold mb-4 text-center">Markets We Cover</h2>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">Curated sourcing across Sri Lanka's highest-demand corridors for retirement and investment buyers.</p>
          <div className="grid gap-4 sm:grid-cols-3 max-w-4xl mx-auto">
            {country.markets.map((m) => (
              <Card key={m.slug}><CardContent className="p-6">
                <p className="font-semibold mb-2">{m.name}</p>
                <p className="text-sm text-muted-foreground">{m.description}</p>
              </CardContent></Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container px-4 max-w-md mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">Start Your Sri Lanka Search</h2>
            <p className="mt-4 text-muted-foreground">Tell us whether you're looking for retirement living or investment growth — we'll curate options for you.</p>
          </div>
          <Card><CardContent className="p-6"><ContactForm /></CardContent></Card>
        </div>
      </section>
    </div>
  )
}
