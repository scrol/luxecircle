import { ListingCard } from "@/components/luxecircle/listing-card"
import { SearchForm } from "@/components/luxecircle/search-form"
import { allListingItems, filterListings } from "@/lib/listings"
import { Suspense } from "react"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "AI-Vetted Listings | LuxeCircle",
  description: "Curated Goa real estate investment opportunities with ROI-led intelligence.",
}

export default function ListingsPage({
  searchParams,
}: {
  searchParams: { search?: string; location?: string; type?: string }
}) {
  const items = filterListings(allListingItems(), searchParams)

  return (
    <div className="py-12 md:py-24">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">AI-Vetted Listings</h1>
          <p className="mt-4 text-muted-foreground">
            Discover our collection of curated investment-grade properties in Goa
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="p-4 mb-8 space-y-4 border rounded-lg">
            <Suspense>
              <SearchForm />
            </Suspense>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <ListingCard key={item.href} item={item} />
            ))}
            {items.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No listings match your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
