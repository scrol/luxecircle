"use client"

import { ListingCard } from "@/components/luxecircle/listing-card"
import { SearchForm } from "@/components/luxecircle/search-form"
import { allListingItems, filterListings } from "@/lib/listings"
import { useProjects } from "@/lib/store"
import { Suspense, useMemo } from "react"
import { useSearchParams } from "next/navigation"

function ListingsContent() {
  const projects = useProjects()
  const params = useSearchParams()
  const filters = {
    search: params.get("search") ?? undefined,
    location: params.get("location") ?? undefined,
    type: params.get("type") ?? undefined,
    country: params.get("country") ?? undefined,
  }
  const items = useMemo(
    () => filterListings(allListingItems(undefined, projects), filters),
    [projects, filters.search, filters.location, filters.type, filters.country],
  )
  const countryLabel = filters.country === "india" ? "India" : filters.country === "sri-lanka" ? "Sri Lanka" : null

  return (
    <div className="py-12 md:py-24">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {countryLabel ? `${countryLabel} Listings` : "AI-Vetted Listings"}
          </h1>
          <p className="mt-4 text-muted-foreground">
            Curated investment-grade properties across India and Sri Lanka
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="p-4 mb-8 space-y-4 border rounded-lg">
            <SearchForm />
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

export function ListingsClient() {
  return (
    <Suspense fallback={<div className="container py-24 text-center text-muted-foreground">Loading listings...</div>}>
      <ListingsContent />
    </Suspense>
  )
}
