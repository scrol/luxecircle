import { ContactForm } from "@/components/contact-form"
import { ContactCtas } from "@/components/luxecircle/cta-buttons"
import { getCountry } from "@/lib/countries-data"
import { listProjects } from "@/lib/server/projects"
import { projectToListing } from "@/lib/listings"
import { ListingCard } from "@/components/luxecircle/listing-card"
import { IconWell, OrnamentDivider } from "@/components/luxecircle/ornaments"
import { Check, Home, Landmark, TrendingUp } from "lucide-react"
import Image from "next/image"
import { notFound } from "next/navigation"

export const metadata = {
  title: "Sri Lanka",
  description: "Retirement living and growth investing across Sri Lanka — curated with LuxeCircle diligence.",
}

export default async function SriLankaPage() {
  const country = getCountry("sri-lanka")
  if (!country) notFound()
  const projects = await listProjects({ country: "sri-lanka" })
  const cards = projects.map(projectToListing)

  return (
    <>
      <section className="relative flex min-h-[78vh] items-end overflow-hidden">
        <Image src={country.heroImage} alt="Sri Lanka" fill priority className="object-cover animate-ken" sizes="100vw" />
        <div className="absolute inset-0 luxe-gradient" />
        <div className="container relative z-10 px-4 pb-16 pt-28 text-white">
          <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
            <Landmark className="h-4 w-4 text-[hsl(36,35%,68%)]" />
            {country.flag} Sri Lanka
          </div>
          <p className="font-display text-5xl tracking-tight md:text-7xl">Sri Lanka</p>
          <h1 className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">{country.headline}</h1>
          <p className="mt-4 max-w-xl text-white/75">{country.subHeadline}</p>
          <div className="mt-8">
            <ContactCtas />
          </div>
        </div>
      </section>

      <section className="section-pad border-b">
        <div className="container px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">Segments</p>
            <h2 className="display-title mt-3">Retire well. Invest smart.</h2>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            {country.segments.map((segment, i) => (
              <div key={segment.slug} className="border-t border-border pt-6">
                <IconWell icon={i === 0 ? Home : TrendingUp} tone={i === 0 ? "emerald" : "sky"} />
                <h3 className="mt-5 font-display text-2xl tracking-tight">{segment.title}</h3>
                <p className="mt-2 text-sm text-primary">{segment.tagline}</p>
                <p className="mt-4 text-muted-foreground">{segment.description}</p>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {segment.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container px-4">
          <h2 className="display-title mb-4">Current inventory</h2>
          {cards.length === 0 ? (
            <div className="mt-8 max-w-xl">
              <IconWell icon={Home} tone="teal" className="mb-4" />
              <p className="text-muted-foreground">
                Sri Lanka inventory is opening by invitation while we complete diligence. Share your brief — we will match retirement and growth opportunities as they clear vetting.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {cards.map((item) => (
                <ListingCard key={item.href} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-pad border-t bg-white/50">
        <div className="container mx-auto max-w-lg px-4">
          <h2 className="display-title text-center">Request Sri Lanka access</h2>
          <OrnamentDivider className="mx-auto mt-5 max-w-[140px]" />
          <div className="luxe-panel mt-8 p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
