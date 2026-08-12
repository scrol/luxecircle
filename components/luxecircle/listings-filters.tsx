"use client"

import { SearchForm } from "@/components/luxecircle/search-form"
import { Suspense } from "react"

export function ListingsFilters() {
  return (
    <div className="mx-auto max-w-4xl border border-border/80 bg-white/80 p-4 backdrop-blur md:p-6">
      <Suspense fallback={<div className="h-24 animate-pulse rounded bg-muted" />}>
        <SearchForm />
      </Suspense>
    </div>
  )
}
