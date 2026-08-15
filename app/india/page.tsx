import { ContactForm } from "@/components/contact-form"
import { projectToListing } from "@/lib/listings"
import { getCountry } from "@/lib/countries-data"
import { listProjects } from "@/lib/server/projects"
import { formatPriceINR, formatPricePerSqFt } from "@/lib/luxecircle-data"
import { ListingCard } from "@/components/luxecircle/listing-card"
import { CornerFrame, IconWell, OrnamentDivider } from "@/components/luxecircle/ornaments"
import { Button } from "@/components/ui/button"
import { Calendar, IndianRupee, Landmark, MapPinned, Scale } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

export const metadata = {
  title: "India · Goa",
  description: "AI-vetted Goa investment apartments — below-market entry in North Goa's growth corridors.",
}

export default async function IndiaPage() {
  const country = getCountry("india")
  if (!country) notFound()
  const projects = await listProjects({ country: "india" })
  const featured = projects[0]
  const cards = projects.map(projectToListing)

  return (
    <>
      <section className="relative flex min-h-[78vh] items-end overflow-hidden">
        <Image src={country.heroImage} alt="Goa" fill priority className="object-cover animate-ken" sizes="100vw" />
        <div className="absolute inset-0 luxe-gradient" />
        <div className="container relative z-10 px-4 pb-16 pt-28 text-white">
          <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
            <Landmark className="h-4 w-4 text-[hsl(36,35%,68%)]" />
            {country.flag} India · Goa
          </div>
          <p className="font-display text-5xl tracking-tight md:text-7xl">India</p>
          <h1 className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">{country.headline}</h1>
          <p className="mt-4 max-w-xl text-white/75">{country.subHeadline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="rounded-sm">
              <Link href="/listings?country=india">Browse Goa listings</Link>
            </Button>
            {featured && (
              <Button asChild variant="outline" className="rounded-sm border-white/30 bg-transparent text-white hover:bg-white/10">
                <Link href={`/projects/${featured.slug}`}>Featured: {featured.name}</Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {featured && (
        <section className="section-pad border-b">
          <div className="container grid items-center gap-10 px-4 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={featured.heroImage} alt={featured.name} fill className="object-cover" sizes="50vw" />
              <CornerFrame />
            </div>
            <div>
              <p className="eyebrow">Featured project</p>
              <h2 className="display-title mt-3">{featured.name}</h2>
              <p className="prose-muted mt-4">{featured.tagline}</p>
              <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
                <div className="flex gap-3">
                  <IconWell icon={IndianRupee} tone="amber" size="sm" />
                  <div>
                    <dt className="text-muted-foreground">From</dt>
                    <dd className="mt-1 font-medium">{formatPriceINR(featured.startingPrice)}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <IconWell icon={Scale} tone="indigo" size="sm" />
                  <div>
                    <dt className="text-muted-foreground">Entry</dt>
                    <dd className="mt-1 font-medium">{formatPricePerSqFt(featured.pricePerSqFt)}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <IconWell icon={MapPinned} tone="emerald" size="sm" />
                  <div>
                    <dt className="text-muted-foreground">Market comps</dt>
                    <dd className="mt-1 font-medium">{formatPricePerSqFt(featured.marketPricePerSqFt)}+</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <IconWell icon={Calendar} tone="rose" size="sm" />
                  <div>
                    <dt className="text-muted-foreground">Possession</dt>
                    <dd className="mt-1 font-medium">{featured.completionTimeline}</dd>
                  </div>
                </div>
              </dl>
              <Button asChild className="mt-8 rounded-sm">
                <Link href={`/projects/${featured.slug}`}>Open project</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      <section className="section-pad">
        <div className="container px-4">
          <h2 className="display-title mb-10">Goa inventory</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((item) => (
              <ListingCard key={item.href} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t bg-white/50">
        <div className="container mx-auto max-w-lg px-4">
          <h2 className="display-title text-center">Talk Goa with us</h2>
          <OrnamentDivider className="mx-auto mt-5 max-w-[140px]" />
          <div className="luxe-panel mt-8 p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
