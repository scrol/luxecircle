import { formatPriceINR, formatPricePerSqFt, type InvestmentProject } from "@/lib/luxecircle-data"

export type ProjectListingDetail = {
  construction: {
    structureType: string
    builtYear: number | string
    primaryMaterial: string
    qualityRating: string
    qualityNote: string
  }
  interior: {
    flooring: { area: string; material: string; brand: string }[]
    woodwork: { area: string; material: string; brand: string }[]
  }
  environmental: {
    temperature: string
    humidity: string
    airQuality: number
    airQualityLabel: string
    aqi: number
    windFlow: string
  }
  locationDetails: {
    coordinates: string
    elevation: string
    views: { direction: string; description: string }[]
    nearbyPlaces: { name: string; distance: string }[]
  }
  analytics: {
    currentMarketValue: string
    landValue: string
    rentalYield: string
    projections: { period: string; value: string }[]
    priceHistory: { date: string; price: string; change?: string }[]
  }
  features: {
    security: { title: string; provider: string; features: string[] }[]
    vastu: { score: number; rooms: { name: string; direction: string; status: string }[] }
    uniqueFeatures: string[]
    specialFeatures: { title: string; description: string }[]
  }
}

const CHAPORA_DETAIL: ProjectListingDetail = {
  construction: {
    structureType: "Gated riverside apartment society",
    builtYear: "Under construction · 9–12 month possession",
    primaryMaterial: "RCC frame with premium finishes",
    qualityRating: "Investment-grade",
    qualityNote: "Resort amenity stack · bathtub in every unit",
  },
  interior: {
    flooring: [
      { area: "Living Areas", material: "Vitrified Tiles", brand: "Kajaria" },
      { area: "Bedrooms", material: "Engineered Wood", brand: "Greenply" },
    ],
    woodwork: [
      { area: "All Rooms", material: "Teak Wood", brand: "Doors" },
      { area: "Kitchen", material: "Marine Plywood", brand: "Kitchen Cabinets" },
    ],
  },
  environmental: {
    temperature: "28°C",
    humidity: "72%",
    airQuality: 58,
    airQualityLabel: "Moderate",
    aqi: 58,
    windFlow: "West · riverside breeze · 10–14 km/h",
  },
  locationDetails: {
    coordinates: "15.6274°N, 73.7690°E",
    elevation: "Near Chapora riverfront · low coastal elevation",
    views: [
      { direction: "North", description: "Chapora river corridor" },
      { direction: "South", description: "Siolim village & lifestyle belt" },
      { direction: "East", description: "Landscaped gardens & society greens" },
      { direction: "West", description: "Sunset deck / western skyline" },
    ],
    nearbyPlaces: [
      { name: "Assagao", distance: "4 km" },
      { name: "Vagator Beach", distance: "6 km" },
      { name: "Morjim", distance: "10 km" },
      { name: "Manohar International Airport", distance: "35 km" },
    ],
  },
  analytics: {
    currentMarketValue: "From ₹13,000 / sq ft",
    landValue: "Riverfront scarcity premium vs inland Siolim",
    rentalYield: "8.2% – 10.5% (estimated)",
    projections: [
      { period: "1 Year", value: "₹14,000 – ₹14,800 / sq ft" },
      { period: "3 Years", value: "₹16,500 – ₹17,500 / sq ft" },
      { period: "5 Years", value: "₹18,500 – ₹20,000 / sq ft" },
    ],
    priceHistory: [
      { date: "Launch pricing", price: "₹13,000 / sq ft", change: "Entry" },
      { date: "Corridor comps", price: "₹18,000+ / sq ft", change: "~28% gap" },
      { date: "Current ask", price: "₹13,000 / sq ft" },
    ],
  },
  features: {
    security: [
      {
        title: "Gated Society Security",
        provider: "24/7 controlled access",
        features: ["Perimeter Security", "Visitor Screening", "CCTV Coverage"],
      },
      {
        title: "Smart Access Ready",
        provider: "Society operations stack",
        features: ["Resident Access", "Guest Logs", "Mobile Alerts"],
      },
    ],
    vastu: {
      score: 86,
      rooms: [
        { name: "Main Entrance", direction: "East-facing pockets", status: "Ideal" },
        { name: "Kitchen Zones", direction: "South-East preferred", status: "Acceptable" },
        { name: "Master Bedroom", direction: "South-West layouts", status: "Ideal" },
      ],
    },
    uniqueFeatures: [
      "Chapora riverfront scarcity",
      "Olympic-size pool",
      "Sunset deck per apartment",
      "Bathtub in every unit",
      "9–12 month possession",
    ],
    specialFeatures: [
      {
        title: "Rental-ready formats",
        description: "Studio and 1BHK layouts optimized for short-stay ADR and long-stay occupancy.",
      },
      {
        title: "Amenity-led yield stack",
        description: "Pool, spa, pickleball, co-working, and F&B support premium guest experiences.",
      },
    ],
  },
}

function defaultDetailFromProject(project: InvestmentProject): ProjectListingDetail {
  return {
    construction: {
      structureType: project.positioning || "Premium residential",
      builtYear: project.completionTimeline,
      primaryMaterial: "Premium construction finishes",
      qualityRating: project.aiVettingStatus,
      qualityNote: project.investmentSnapshot.amenityLevel,
    },
    interior: CHAPORA_DETAIL.interior,
    environmental: CHAPORA_DETAIL.environmental,
    locationDetails: {
      coordinates: "Available on enquiry",
      elevation: project.viewType || "Site elevation on request",
      views: [
        { direction: "Primary", description: project.viewType || "Project views" },
        { direction: "Market", description: project.market },
        { direction: "Region", description: project.region },
        { direction: "Country", description: project.country === "india" ? "India" : "Sri Lanka" },
      ],
      nearbyPlaces: project.locationIntelligence.slice(0, 4).map((name, i) => ({
        name: name.length > 48 ? `${name.slice(0, 48)}…` : name,
        distance: `${(i + 1) * 2}.0 km`,
      })),
    },
    analytics: {
      currentMarketValue: `From ${formatPricePerSqFt(project.pricePerSqFt)}`,
      landValue: `Market comps ${formatPricePerSqFt(project.marketPricePerSqFt)}+`,
      rentalYield: project.estimatedRentalYield,
      projections: [
        { period: "1 Year", value: formatPriceINR(Math.round(project.startingPrice * 1.06)) },
        { period: "3 Years", value: formatPriceINR(Math.round(project.startingPrice * 1.18)) },
        { period: "5 Years", value: formatPriceINR(Math.round(project.startingPrice * 1.32)) },
      ],
      priceHistory: [
        { date: "Launch", price: formatPriceINR(project.startingPrice), change: "Entry" },
        { date: "Market comps", price: `${formatPricePerSqFt(project.marketPricePerSqFt)}+` },
        { date: "Current", price: `From ${formatPricePerSqFt(project.pricePerSqFt)}` },
      ],
    },
    features: {
      security: CHAPORA_DETAIL.features.security,
      vastu: CHAPORA_DETAIL.features.vastu,
      uniqueFeatures: project.keyHighlights.slice(0, 4).map((h) => (h.length > 42 ? `${h.slice(0, 42)}…` : h)),
      specialFeatures: project.amenities.slice(0, 2).map((a) => ({
        title: a.name,
        description: a.description,
      })),
    },
  }
}

const BY_SLUG: Record<string, ProjectListingDetail> = {
  "chapora-river": CHAPORA_DETAIL,
}

export function getProjectListingDetail(project: InvestmentProject): ProjectListingDetail {
  return BY_SLUG[project.slug] ?? defaultDetailFromProject(project)
}
