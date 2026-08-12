import { getCountryLabel } from "@/lib/countries-data"
import { CHAPORA_RIVER, PROJECTS, type CountrySlug, type InvestmentProject, type ProjectProduct } from "@/lib/luxecircle-data"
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
    aiScore: project.aiAnalysis.amenityScore,
    status: project.aiVettingStatus,
    meta: `${project.market} · ${project.viewType}`,
    appreciation: `From ${formatSqFt(project.pricePerSqFt)} · ${project.completionTimeline} possession`,
  }
}

export function productToListing(product: ProjectProduct, project = CHAPORA_RIVER): ListingCardItem {
  return {
    href: `/projects/chapora-river/${product.slug}`,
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
  const items = projects.flatMap((p) => [
    projectToListing(p),
    ...p.products.map((prod) => productToListing(prod, p)),
  ])
  return items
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
      if (!`${item.title} ${item.description} ${item.location} ${item.countryLabel}`.toLowerCase().includes(q)) return false
    }
    if (filters.location && filters.location !== "all") {
      if (!item.location.toLowerCase().includes(filters.location.toLowerCase())) return false
    }
    if (filters.type && filters.type !== "all") {
      if (item.type !== filters.type && !item.meta.toLowerCase().includes(filters.type.toLowerCase())) return false
    }
    return true
  })
}
