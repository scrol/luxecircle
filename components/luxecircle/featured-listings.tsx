"use client"

import { ListingCard } from "@/components/luxecircle/listing-card"
import { allListingItems } from "@/lib/listings"
import { useProjects } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Brain, ArrowRight } from "lucide-react"
import Link from "next/link"

export function FeaturedListings() {
  const projects = useProjects()
  const items = allListingItems(undefined, projects).slice(0, 6)

  return (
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
          {items.map((item) => (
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
  )
}
