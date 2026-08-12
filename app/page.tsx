import { ListingCard } from "@/components/luxecircle/listing-card"
import { SearchForm } from "@/components/luxecircle/search-form"
import { HeroCtas } from "@/components/luxecircle/cta-buttons"
import { ContactForm } from "@/components/contact-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { allListingItems } from "@/lib/listings"
import { BRAND, WHY_LUXECIRCLE } from "@/lib/luxecircle-data"
import { ArrowRight, BarChart3, Brain, FileSearch, MapPin, Percent, ShieldCheck, Sparkles, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Suspense } from "react"

const ICONS = [FileSearch, BarChart3, Percent, MapPin, ShieldCheck, Sparkles, TrendingUp]

export default function Home() {
  return (
    <>
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop" alt="Premium Goa river-view" className="absolute inset-0 object-cover w-full h-full" />
        <div className="absolute inset-0 luxe-gradient opacity-80" />
        <div className="container relative z-10 px-4 py-24 text-center text-white">
          <p className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-xs uppercase tracking-[0.2em] bg-white/10 backdrop-blur rounded-full border border-white/20">
            <Sparkles className="w-4 h-4 text-[hsl(38,65%,58%)]" />{BRAND.tagline}
          </p>
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl mb-6 leading-tight">{BRAND.heroHeadline}</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80 mb-10">{BRAND.subHeadline}</p>
          <HeroCtas />
        </div>
      </section>

      <section className="py-16 md:py-24 border-b">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-primary mb-2">Why LuxeCircle</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Goa real estate intelligence, not brokerage noise</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {WHY_LUXECIRCLE.map((item, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <Card key={item.title}><CardContent className="p-6"><Icon className="w-8 h-8 mb-4 text-primary" /><h3 className="font-semibold mb-2">{item.title}</h3><p className="text-sm text-muted-foreground">{item.description}</p></CardContent></Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Find Your Investment</h2>
            <p className="mt-4 text-muted-foreground">Browse our AI-vetted collection of premium Goa listings</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="p-4 space-y-4 border rounded-lg">
              <Suspense><SearchForm /></Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted md:py-24">
        <div className="container px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">AI-Recommended Listings</h2>
              <p className="mt-2 text-muted-foreground">Projects selected by AI-assisted vetting for yield, risk visibility, and resale potential</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI Curated</span>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {allListingItems().map((item) => (
              <ListingCard key={item.href} item={item} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/listings">
              <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                View All Listings
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 luxe-gradient text-white">
        <div className="container px-4 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">How AI vetting works</h2>
          <p className="text-white/75 mb-8">Legal irregularities, market benchmarks, rental yield, location growth, amenity scoring, and resale potential — before a project enters our curated layer.</p>
          <Link href="/how-ai-vetting-works"><Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">See the Vetting Framework <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-24 bg-muted/40">
        <div className="container px-4">
          <div className="max-w-md mx-auto text-center mb-8">
            <h2 className="text-3xl font-bold">Speak with LuxeCircle</h2>
            <p className="mt-4 text-muted-foreground">Request investment decks, ROI estimates, or schedule a site visit.</p>
          </div>
          <div className="max-w-md mx-auto"><Card><CardContent className="p-6"><ContactForm /></CardContent></Card></div>
        </div>
      </section>
    </>
  )
}
