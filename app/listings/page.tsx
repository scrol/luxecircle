import { ListingCard } from "@/components/luxecircle/listing-card"
import { allListingItems, filterListings, listingLocations, listingTypes } from "@/lib/listings"
import { listProjects } from "@/lib/server/projects"
import { ListingsFilters } from "@/components/luxecircle/listings-filters"
import { OrnamentDivider } from "@/components/luxecircle/ornaments"
import { SearchX } from "lucide-react"

export const metadata = {
  title: "Listings",
  description: "AI-vetted investment listings across India and Sri Lanka.",
}

export const dynamic = "force-dynamic"

type Props = { searchParams: Record<string, string | string[] | undefined> }

export default async function ListingsPage({ searchParams }: Props) {
  const projects = await listProjects()
  const country = typeof searchParams.country === "string" ? searchParams.country : "all"
  const search = typeof searchParams.search === "string" ? searchParams.search : ""
  const location = typeof searchParams.location === "string" ? searchParams.location : "all"
  const type = typeof searchParams.type === "string" ? searchParams.type : "all"

  const items = filterListings(allListingItems(undefined, projects), {
    country,
    search,
    location,
    type,
  })

  return (
    <div className="section-pad">
      <div className="container px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow">Listings</p>
          <h1 className="display-title mt-3">Curated inventory</h1>
          <OrnamentDivider className="mx-auto mt-6 max-w-[160px]" />
          <p className="prose-muted mt-4">Filter by market, format, and intent. Every project on this page passed platform vetting.</p>
        </div>
        <ListingsFilters locations={listingLocations(projects)} types={listingTypes(projects)} />
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ListingCard key={item.href} item={item} />
          ))}
        </div>
        {items.length === 0 && (
          <div className="mt-16 flex flex-col items-center text-center text-muted-foreground">
            <SearchX className="mb-4 h-10 w-10 text-primary/60" />
            <p>No listings match these filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}
