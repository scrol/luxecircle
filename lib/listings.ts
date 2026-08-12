import { CHAPORA_RIVER, PROJECTS, type InvestmentProject, type ProjectProduct } from "@/lib/luxecircle-data"
import type { ListingCardItem } from "@/components/luxecircle/listing-card"

export function projectToListing(project: InvestmentProject): ListingCardItem {
  return {
    href: `/projects/${project.slug}`,
    title: project.name,
    description: project.description,
    image: project.heroImage,
    location: project.location,
    type: "Apartment",
    price: project.startingPrice,
    yieldLabel: project.estimatedRentalYield,
    amenityScore: project.amenityScore,
    aiScore: project.aiAnalysis.amenityScore,
    status: project.aiVettingStatus,
    meta: `${project.productTypes.join(" · ")} · ${project.viewType}`,
    appreciation: `${project.resalePotential} resale potential`,
  }
}

export function productToListing(product: ProjectProduct): ListingCardItem {
  return {
    href: `/projects/chapora-river/${product.slug}`,
    title: `${CHAPORA_RIVER.name} · ${product.name}`,
    description: product.description,
    image: product.image,
    location: CHAPORA_RIVER.location,
    type: product.type,
    price: product.startingPrice,
    yieldLabel: product.estimatedRentalYield,
    amenityScore: CHAPORA_RIVER.amenityScore,
    aiScore: product.type === "Studio" ? 91 : 88,
    status: CHAPORA_RIVER.aiVettingStatus,
    meta: `${product.type} · ${product.viewType}`,
    appreciation: product.type === "Studio" ? "High occupancy potential" : "Strong resale appeal",
  }
}

export function allListingItems(): ListingCardItem[] {
  return [...PROJECTS.map(projectToListing), ...CHAPORA_RIVER.products.map(productToListing)]
}

export function filterListings(
  items: ListingCardItem[],
  filters: { search?: string; location?: string; type?: string },
) {
  return items.filter((item) => {
    if (filters.search) {
      const q = filters.search.toLowerCase()
      if (!`${item.title} ${item.description} ${item.location}`.toLowerCase().includes(q)) return false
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
