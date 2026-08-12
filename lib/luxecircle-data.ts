export type AiVettingStatus = "Vetted" | "Under Review" | "Flagged"
export type YieldPotential = "High" | "Moderate" | "Emerging"
export type ResalePotential = "Strong" | "Stable" | "Early-Stage"
export type CountrySlug = "india" | "sri-lanka"

export type ProjectProduct = {
  id: string
  slug: string
  name: string
  type: "Studio" | "1BHK"
  sqft: number
  startingPrice: number
  pricePerSqFt: number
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
  country: CountrySlug
  region: string
  market: string
  tagline: string
  location: string
  positioning: string
  description: string
  heroImage: string
  gallery: string[]
  viewType: string
  productTypes: string[]
  startingPrice: number
  pricePerSqFt: number
  marketPricePerSqFt: number
  completionTimeline: string
  estimatedRentalYield: string
  amenityScore: number
  aiVettingStatus: AiVettingStatus
  rentalPotential: YieldPotential
  resalePotential: ResalePotential
  locationGrowthScore: string
  keyHighlights: string[]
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
  tagline: "AI-vetted real estate. India & Sri Lanka.",
  /** Hero must lead with the brand — keep supporting line short. */
  heroHeadline: "Buy with clarity.",
  subHeadline: "Cross-border homes and investments, vetted before you commit capital.",
  whatsapp: process.env.NEXT_PUBLIC_BRAND_WHATSAPP || "919876543210",
  email: process.env.NEXT_PUBLIC_BRAND_EMAIL || "invest@luxecircle.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://luxecircle.in",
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
  name: "LuxeCircle · Chapora Riverside",
  formerName: "Sagrados",
  country: "india",
  region: "Goa",
  market: "Siolim, North Goa",
  tagline: "Riverside luxury apartments in North Goa's fastest-developing hotspot — priced below market, delivered in months not years.",
  location: "Siolim, North Goa · Chapora Riverside",
  positioning: "Gated Riverside Luxury Apartment Society",
  description: "LuxeCircle · Chapora Riverside is a gated luxury apartment society positioned almost on the Chapora riverfront in Siolim — North Goa's most rapidly developing corridor. With 15+ amenities including the only Olympic-size swimming pool in a gated society here, designated sunset decks per apartment, and premium finishes including bathtubs in every unit, this is a rare below-market entry in a supply-constrained micro-location.",
  heroImage: IMG.hero,
  gallery: [IMG.river, IMG.sunset, IMG.pool, IMG.interior, IMG.lifestyle],
  viewType: "Chapora River View",
  productTypes: ["Studio Apartments", "1BHK Apartments"],
  pricePerSqFt: 13000,
  marketPricePerSqFt: 18000,
  completionTimeline: "9–12 months",
  startingPrice: 5850000,
  estimatedRentalYield: "8.2% – 10.5% (estimated)",
  amenityScore: 94,
  aiVettingStatus: "Vetted",
  rentalPotential: "High",
  resalePotential: "Strong",
  locationGrowthScore: "Very High",
  keyHighlights: [
    "Almost on the Chapora riverfront — direct riverside positioning with view scarcity",
    "Located in Siolim, North Goa's hottest developing corridor",
    "15+ amenities including the only Olympic-size swimming pool in a gated society in the area",
    "Designated sunset deck space allocated for each apartment",
    "Vast open spaces — landscaped gardens, GYM, pickleball court, SPA & restaurant",
    "Bathtub fitted in every unit — a premium differentiator for short-stay ADR",
    "Starting at ₹13,000/sq ft vs ₹18,000+ ongoing market rate in the micro-location",
    "Project completion in 9–12 months — peers typically take years to deliver",
  ],
  amenities: [
    { name: "Olympic-Size Swimming Pool", description: "The only Olympic-size pool in a gated society in the Siolim–Chapora corridor." },
    { name: "Sunset Deck (Per Apartment)", description: "Designated sunset deck space for each unit — a rare amenity in Goa apartment supply." },
    { name: "Landscaped Gardens", description: "Vast open green spaces with curated landscaping across the society." },
    { name: "Fully Equipped GYM", description: "Resident fitness centre supporting wellness tourism and long-stay appeal." },
    { name: "Pickleball Court", description: "Active lifestyle infrastructure aligned with premium short-stay demand." },
    { name: "SPA & Wellness Centre", description: "On-site spa supporting premium guest experiences and ADR." },
    { name: "Restaurant & F&B", description: "In-society dining for residents and short-stay guests." },
    { name: "Club House", description: "Community clubhouse for events, co-working, and guest experiences." },
    { name: "Gated Society Security", description: "Controlled access with 24/7 security for investor and resident confidence." },
    { name: "River View Zones", description: "Dedicated Chapora river-view pockets maximizing scarcity-led pricing power." },
    { name: "Premium Arrival Experience", description: "Designed entry sequence signaling boutique luxury positioning." },
    { name: "Bathtub in Every Unit", description: "Premium bathroom fit-out with bathtub — supports higher short-stay rates." },
    { name: "Rental-Ready Layouts", description: "Formats optimized for operational efficiency and occupancy." },
    { name: "Co-Working Lounge", description: "Shared workspace for digital nomads and long-stay renters." },
    { name: "EV Charging Points", description: "Future-ready infrastructure for premium resident convenience." },
  ],
  products: [
    {
      id: "chapora-studio", slug: "studio", name: "Studio Apartment", type: "Studio",
      sqft: 450, pricePerSqFt: 13000, startingPrice: 5850000,
      estimatedRentalYield: "9.0% – 11.2% (estimated)", viewType: "Chapora River View",
      description: "Compact riverside studio with bathtub, sunset deck access, and full society amenity stack — ideal for short-stay operators and yield-focused investors.",
      investorProfile: ["Yield-focused investors", "Short-stay operators", "First-time Goa buyers"],
      highlights: ["₹13,000/sq ft entry vs ₹18,000+ market", "450 sq ft with bathtub & sunset deck", "Fast 9–12 month possession timeline", "Olympic pool & 15+ society amenities"],
      image: IMG.interior,
    },
    {
      id: "chapora-1bhk", slug: "1bhk", name: "1BHK Apartment", type: "1BHK",
      sqft: 650, pricePerSqFt: 13000, startingPrice: 8450000,
      estimatedRentalYield: "7.8% – 9.8% (estimated)", viewType: "Chapora River View",
      description: "Spacious 1BHK with Chapora river views, bathtub, and designated sunset deck — built for couples, families, and premium long-stay renters.",
      investorProfile: ["Lifestyle buyers", "Premium STR operators", "Long-hold appreciation investors"],
      highlights: ["650 sq ft at below-market ₹13,000/sq ft", "Higher ADR potential vs studio formats", "Bathtub + sunset deck in every unit", "Siolim growth corridor appreciation upside"],
      image: IMG.lifestyle,
    },
  ],
  investmentSnapshot: { buyerTypes: ["Investor", "Lifestyle Buyer", "Rental Yield Buyer"], amenityLevel: "15+ Amenity Gated Society" },
  whyThisProject: [
    "Almost on the Chapora riverfront — one of the last riverside parcels in Siolim",
    "Siolim is North Goa's fastest-developing hotspot with infrastructure momentum",
    "Only Olympic-size swimming pool in a gated society in this micro-market",
    "Designated sunset deck per apartment — rare in comparable supply",
    "15+ amenities including SPA, restaurant, pickleball, gym, and vast gardens",
    "Bathtub in every unit supports premium short-stay pricing",
    "₹13,000/sq ft entry vs ₹18,000+ prevailing market rate — ~28% pricing advantage",
    "9–12 month completion vs multi-year timelines for peer projects",
  ],
  aiAnalysis: {
    marketComparison: "Entry at ₹13,000/sq ft vs ₹18,000+ AI-adjusted comps — ~28% below ongoing market",
    rentalYieldEstimate: "8.2% – 10.5% gross (estimated, market-backed)",
    amenityScore: 94, locationScore: 91,
    irregularityCheck: "No critical title flags detected in AI-assisted review",
    pricingBenchmark: "Significantly below comparable amenity-rich projects in Siolim",
    roiPotential: "Strong medium-term ROI — pricing advantage + fast possession + amenity depth",
    riskFlags: ["Tourism seasonality", "Regulatory monitoring advised", "Verify RERA approvals on enquiry"],
  },
  locationIntelligence: [
    "Siolim–Chapora corridor is North Goa's highest-growth micro-market",
    "Riverfront scarcity supports premium positioning vs inland supply",
    "Proximity to Assagao, Vagator, and Morjim lifestyle demand zones",
    "Growing digital nomad and long-stay rental segment",
    "Infrastructure upgrades accelerating North Goa development pipeline",
  ],
}

export const PROJECTS: InvestmentProject[] = [CHAPORA_RIVER]

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug)
}

export function getProjectsByCountry(country: CountrySlug) {
  return PROJECTS.filter((p) => p.country === country)
}

export function formatPricePerSqFt(price: number) {
  return `₹${price.toLocaleString("en-IN")}/sq ft`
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
