"use client"

import { SearchForm } from "@/components/luxecircle/search-form"
import { Suspense } from "react"

export function ListingsFilters({ locations, types }: { locations: string[]; types: string[] }) {
  return (
    <div className="luxe-panel mx-auto max-w-4xl p-4 md:p-6">
      <Suspense fallback={<div className="h-24 animate-pulse rounded bg-muted" />}>
        <SearchForm locations={locations} types={types} />
      </Suspense>
    </div>
  )
}
