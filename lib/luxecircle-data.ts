export type AiVettingStatus = "Vetted" | "Under Review" | "Flagged"
export type YieldPotential = "High" | "Moderate" | "Emerging"
export type ResalePotential = "Strong" | "Stable" | "Early-Stage"

export type ProjectProduct = {
  id: string
  slug: string
  name: string
  type: "Studio" | "1BHK"
  startingPrice: number
  estimatedRentalYield: string
  viewType: string
  description: string
  investorProfile: string[]
  highlights: string[]
  image: string
}

export type ProjectAmenity = { name: string; description: string }

export type InvestmentProject = {
  id: string
  slug: string
  name: string
  formerName?: string
  tagline: string
  location: string
  positioning: string
  description: string
  heroImage: string
  gallery: string[]
  viewType: string
  productTypes: string[]
  startingPrice: number
  estimatedRentalYield: string
  amenityScore: number
  aiVettingStatus: AiVettingStatus
  rentalPotential: YieldPotential
  resalePotential: ResalePotential
  locationGrowthScore: string
  amenities: ProjectAmenity[]
  products: ProjectProduct[]
  investmentSnapshot: { buyerTypes: string[]; amenityLevel: string }
  whyThisProject: string[]
  aiAnalysis: {
    marketComparison: string
    rentalYieldEstimate: string
    amenityScore: number
    locationScore: number
    irregularityCheck: string
    pricingBenchmark: string
    roiPotential: string
    riskFlags: string[]
  }
  locationIntelligence: string[]
}

export const BRAND = {
  name: "LuxeCircle",
  tagline: "Goa's new-age real estate investment layer.",
  heroHeadline: "AI-vetted Goa real estate for investors who care about ROI, not just views.",
  subHeadline: "Curated properties. Verified risks. ROI-led decisions.",
  whatsapp: "919876543210",
  email: "invest@luxecircle.com",
}

export const WHY_LUXECIRCLE = [
  { title: "AI Irregularity Checks", description: "Surface documentation gaps, ownership red flags, and structural inconsistencies before you commit capital." },
  { title: "Market Price Benchmarking", description: "Compare asking prices against Goa micro-market comps, not generic portal averages." },
  { title: "Rental Yield Analysis", description: "Model short-stay, long-stay, and hybrid rental scenarios with estimated yield bands." },
  { title: "Location Growth Potential", description: "Score tourism demand, infrastructure momentum, and scarcity drivers for each micro-location." },
  { title: "Documentation Screening", description: "AI-assisted review of title clarity, approvals, and developer track record visibility." },
  { title: "Amenity & Lifestyle Scoring", description: "Quantify how resort-grade amenities support occupancy, ADR, and resale narratives." },
  { title: "Exit & Resale Potential", description: "Assess liquidity, buyer pool depth, and format resalability for investor-grade exits." },
]

export const AI_VETTING_STEPS = [
  { step: "01", title: "Legal & Document Irregularity Checks", description: "Flag missing approvals, title chain gaps, and developer documentation inconsistencies." },
  { step: "02", title: "Price vs Market Benchmark", description: "Benchmark project pricing against comparable Goa transactions and active supply." },
  { step: "03", title: "Rental Yield Potential", description: "Estimate yield ranges using amenity depth, format, and location-led demand signals." },
  { step: "04", title: "Location Growth Analysis", description: "Evaluate tourism flows, connectivity, and premium lifestyle cluster proximity." },
  { step: "05", title: "Amenity / Lifestyle Scoring", description: "Score shared infrastructure that supports premium short-stay and long-stay demand." },
  { step: "06", title: "Exit / Resale Potential", description: "Review format liquidity, investor demand, and long-term appreciation pathways." },
  { step: "07", title: "Risk Flag Summary", description: "Consolidate risks into a readable investor brief — not buried in brochures." },
  { step: "08", title: "Investor Suitability Scoring", description: "Match projects to yield, lifestyle, and appreciation-oriented investor profiles." },
]

export const INVESTMENT_THESIS = [
  { title: "Goa is a yield + lifestyle market", body: "Premium Goa assets combine short-stay rental demand with long-term lifestyle appeal — when the asset format and amenities are right." },
  { title: "Format drives occupancy", body: "Studios and 1BHK units often rent faster, turnover more efficiently, and appeal to tourists, couples, and digital nomads." },
  { title: "Amenities are revenue infrastructure", body: "Pools, clubs, and river-view decks are not just marketing — they support ADR, reviews, and resale stories." },
  { title: "AI reduces blind-spot investing", body: "LuxeCircle uses AI-assisted vetting to improve risk visibility before capital is deployed — not after." },
]

const IMG = {
  hero: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2070&auto=format&fit=crop",
  river: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop",
  pool: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
  sunset: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
  interior: "https://images.unsplash.com/photo-1600210492486-724fe994c013?q=80&w=1974&auto=format&fit=crop",
  lifestyle: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
}

export const CHAPORA_RIVER: InvestmentProject = {
  id: "luxecircle-chapora-river",
  slug: "chapora-river",
  name: "LuxeCircle - Chapora River",
  formerName: "Sagrados",
  tagline: "River-view apartments built for lifestyle, yield, and long-term Goa appreciation.",
  location: "Chapora River, North Goa",
  positioning: "River View Super Amenity Apartment Complex",
  description: "LuxeCircle - Chapora River is a curated riverside apartment complex overlooking the Chapora River, designed for investors and lifestyle buyers targeting Goa's next premium high-yield destination.",
  heroImage: IMG.hero,
  gallery: [IMG.river, IMG.sunset, IMG.pool, IMG.interior, IMG.lifestyle],
  viewType: "Chapora River View",
  productTypes: ["Studio Apartments", "1BHK Apartments"],
  startingPrice: 8500000,
  estimatedRentalYield: "8.2% – 10.5% (estimated)",
  amenityScore: 92,
  aiVettingStatus: "Vetted",
  rentalPotential: "High",
  resalePotential: "Strong",
  locationGrowthScore: "High",
  amenities: [
    { name: "Sunset Lounge", description: "River-facing sunset decks designed for premium short-stay appeal." },
    { name: "Swimming Pool", description: "Resort-grade pool infrastructure supporting lifestyle and rental marketing." },
    { name: "Club House", description: "Community clubhouse for events, co-working, and guest experiences." },
    { name: "Pickleball Court", description: "Active lifestyle amenity aligned with wellness tourism demand." },
    { name: "Landscaped Common Areas", description: "Curated greens and walkways for premium arrival experience." },
    { name: "Premium Arrival Experience", description: "Designed entry sequence signaling boutique project positioning." },
    { name: "Lifestyle Decks", description: "Elevated decks for river views, gatherings, and guest retention." },
    { name: "River View Zones", description: "Dedicated river-view pockets maximizing scarcity-led pricing power." },
    { name: "Community Spaces", description: "Shared zones supporting social stays and long-stay renters." },
    { name: "Rental-friendly Layouts", description: "Formats optimized for operational efficiency and occupancy." },
  ],
  products: [
    {
      id: "chapora-studio", slug: "studio", name: "Studio Apartment", type: "Studio",
      startingPrice: 8500000, estimatedRentalYield: "9.0% – 11.2% (estimated)", viewType: "Chapora River View",
      description: "Compact, rental-friendly studio units ideal for short-stay rentals, solo travellers, couples, and digital nomads.",
      investorProfile: ["Yield-focused investors", "Short-stay operators", "First-time Goa buyers"],
      highlights: ["Lower entry ticket for Goa river-view exposure", "High occupancy potential in tourist corridors", "Efficient operating footprint for STR managers", "Strong amenity leverage from parent project"],
      image: IMG.interior,
    },
    {
      id: "chapora-1bhk", slug: "1bhk", name: "1BHK Apartment", type: "1BHK",
      startingPrice: 12500000, estimatedRentalYield: "7.8% – 9.8% (estimated)", viewType: "Chapora River View",
      description: "Larger lifestyle units ideal for couples, small families, and long-stay renters seeking premium river-view living.",
      investorProfile: ["Lifestyle buyers", "Premium STR operators", "Long-hold appreciation investors"],
      highlights: ["Higher ADR potential vs studio formats", "Strong appeal for long-stay and family segments", "Better resale narrative in premium Goa supply", "River-view scarcity supports pricing power"],
      image: IMG.lifestyle,
    },
  ],
  investmentSnapshot: { buyerTypes: ["Investor", "Lifestyle Buyer", "Rental Yield Buyer"], amenityLevel: "Super Amenity Project" },
  whyThisProject: [
    "River-facing location advantage with view scarcity in North Goa",
    "Amenity-heavy positioning supports premium short-stay ADR",
    "Studio and 1BHK formats are easier to rent, operate, and resell",
    "High appeal for tourists, digital nomads, and long-stay visitors",
    "Lifestyle + investment combination backed by market-backed analysis",
    "AI-assisted vetting improves risk visibility before capital deployment",
  ],
  aiAnalysis: {
    marketComparison: "Pricing aligns within +4% of AI-adjusted North Goa river-view comps",
    rentalYieldEstimate: "8.2% – 10.5% gross (estimated, market-backed)",
    amenityScore: 92, locationScore: 88,
    irregularityCheck: "No critical title flags detected in AI-assisted review",
    pricingBenchmark: "Fair-to-attractive vs comparable amenity-rich projects",
    roiPotential: "Strong medium-term ROI potential with yield-led entry",
    riskFlags: ["Tourism seasonality", "Regulatory monitoring advised", "Completion timeline verification"],
  },
  locationIntelligence: [
    "River-view scarcity supports premium positioning vs inland supply",
    "Proximity to North Goa lifestyle zones and coastal demand corridors",
    "Tourism-led short-stay demand with growing digital nomad segment",
    "Hybrid appeal for weekend investors and long-stay residents",
    "Long-term appreciation possibilities in curated amenity projects",
  ],
}

export const PROJECTS: InvestmentProject[] = [CHAPORA_RIVER]

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug)
}

export function getProduct(projectSlug: string, productSlug: string) {
  return getProjectBySlug(projectSlug)?.products.find((p) => p.slug === productSlug)
}

export function formatPriceINR(price: number) {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
  return `₹${price.toLocaleString("en-IN")}`
}

export function whatsappLink(message: string) {
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`
}
