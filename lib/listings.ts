import { getCountryLabel } from "@/lib/countries-data"
import { PROJECTS, type CountrySlug, type InvestmentProject, type ProjectProduct } from "@/lib/luxecircle-data"
import type { ListingCardItem } from "@/components/luxecircle/listing-card"

export function projectToListing(project: InvestmentProject): ListingCardItem {
  return {
    href: `/projects/${project.slug}`,
    title: project.name,
    description: project.description,
    image: project.heroImage,
    location: project.location,
    country: project.country,
    countryLabel: getCountryLabel(project.country),
    type: "Apartment",
    price: project.startingPrice,
    pricePerSqFt: project.pricePerSqFt,
    yieldLabel: project.estimatedRentalYield,
    amenityScore: project.amenityScore,
    aiScore: project.aiAnalysis?.amenityScore ?? project.amenityScore ?? 0,
    status: project.aiVettingStatus,
    meta: `${project.market} · ${project.viewType}`,
    appreciation: `From ${formatSqFt(project.pricePerSqFt)} · ${project.completionTimeline} possession`,
  }
}

export function productToListing(product: ProjectProduct, project: InvestmentProject): ListingCardItem {
  return {
    href: `/projects/${project.slug}/${product.slug}`,
    title: `${project.name} · ${product.name}`,
    description: product.description,
    image: product.image,
    location: project.location,
    country: project.country,
    countryLabel: getCountryLabel(project.country),
    type: product.type,
    price: product.startingPrice,
    pricePerSqFt: product.pricePerSqFt,
    yieldLabel: product.estimatedRentalYield,
    amenityScore: project.amenityScore,
    aiScore: product.type === "Studio" ? 91 : 88,
    status: project.aiVettingStatus,
    meta: `${product.sqft} sq ft · ${product.viewType}`,
    appreciation: `${formatSqFt(product.pricePerSqFt)} · ${project.completionTimeline} possession`,
  }
}

function formatSqFt(n: number) {
  return `₹${n.toLocaleString("en-IN")}/sq ft`
}

export function allListingItems(country?: CountrySlug, projectsSource: InvestmentProject[] = PROJECTS): ListingCardItem[] {
  const projects = country ? projectsSource.filter((p) => p.country === country) : projectsSource
  return projects.flatMap((p) => [
    projectToListing(p),
    ...(p.products || []).map((prod) => productToListing(prod, p)),
  ])
}

export function listingLocations(projects: InvestmentProject[]) {
  const set = new Set<string>()
  for (const p of projects) {
    if (p.market) set.add(p.market)
    if (p.region) set.add(p.region)
    if (p.location) {
      for (const part of p.location.split(/[·,]/)) {
        const t = part.trim()
        if (t.length > 2) set.add(t)
      }
    }
  }
  return Array.from(set).sort()
}

export function listingTypes(projects: InvestmentProject[]) {
  const set = new Set<string>(["Apartment"])
  for (const p of projects) {
    for (const prod of p.products || []) {
      if (prod.type) set.add(prod.type)
    }
  }
  return Array.from(set).sort()
}

export function filterListings(
  items: ListingCardItem[],
  filters: { search?: string; location?: string; type?: string; country?: string },
) {
  return items.filter((item) => {
    if (filters.country && filters.country !== "all") {
      if (item.country !== filters.country) return false
    }
    if (filters.search) {
      const q = filters.search.toLowerCase()
      if (!`${item.title} ${item.description} ${item.location} ${item.countryLabel} ${item.meta}`.toLowerCase().includes(q)) {
        return false
      }
    }
    if (filters.location && filters.location !== "all") {
      const loc = filters.location.toLowerCase()
      if (
        !item.location.toLowerCase().includes(loc) &&
        !item.meta.toLowerCase().includes(loc) &&
        !item.title.toLowerCase().includes(loc)
      ) {
        return false
      }
    }
    if (filters.type && filters.type !== "all") {
      if (item.type !== filters.type && !item.meta.toLowerCase().includes(filters.type.toLowerCase())) return false
    }
    return true
  })
}
