import { projectToListing } from "@/lib/listings"
import { listProjects } from "@/lib/server/projects"
import { ListingCard } from "@/components/luxecircle/listing-card"
import { OrnamentDivider } from "@/components/luxecircle/ornaments"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, LayoutGrid } from "lucide-react"

export async function FeaturedListings() {
  const projects = await listProjects()
  const items = projects.slice(0, 3).map(projectToListing)

  return (
    <section className="section-pad border-t border-border/70 bg-white/40">
      <div className="container px-4">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="display-title mt-3">Curated for conviction.</h2>
            <OrnamentDivider className="mt-5 max-w-[140px]" />
            <p className="prose-muted mt-3 max-w-lg">Projects that cleared AI-assisted vetting and earn a place on the platform.</p>
          </div>
          <Button asChild variant="outline" className="rounded-sm">
            <Link href="/listings">
              <LayoutGrid className="mr-2 h-4 w-4" />
              All listings <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ListingCard key={item.href} item={item} />
          ))}
        </div>
        {items.length === 0 && (
          <p className="mt-8 text-center text-muted-foreground">No published projects yet.</p>
        )}
      </div>
    </section>
  )
}
