export type PropertyDetail = {
  id: string
  title: string
  description: string
  location: string
  locationTag: string
  status: "For Sale" | "For Rent"
  type: "Villa" | "Apartment" | "Penthouse"
  bedrooms: number
  bathrooms: number
  sqft: number
  priceDisplay: string
  images: string[]
  construction: {
    structureType: string
    builtYear: number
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

const VILLA_IMAGES = [
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600210492486-724fe994c013?q=80&w=1974&auto=format&fit=crop",
]

export const LUXURY_VILLA_RS_PURAM: PropertyDetail = {
  id: "luxury-villa-rs-puram",
  title: "Luxury Villa in RS Puram",
  description:
    "Experience luxury living in this contemporary villa featuring premium finishes, smart home integration, and AI-curated amenities. Perfect for discerning buyers seeking the finest in modern architecture.",
  location: "RS Puram, Coimbatore",
  locationTag: "Coimbatore",
  status: "For Sale",
  type: "Villa",
  bedrooms: 4,
  bathrooms: 5,
  sqft: 3500,
  priceDisplay: "$25,000,000",
  images: VILLA_IMAGES,
  construction: {
    structureType: "Independent Villa",
    builtYear: 2022,
    primaryMaterial: "RCC with Brick Masonry",
    qualityRating: "Premium",
    qualityNote: "International Standards",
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
    temperature: "24°C",
    humidity: "70%",
    airQuality: 65,
    airQualityLabel: "Moderate",
    aqi: 65,
    windFlow: "South-West - 8 km/h",
  },
  locationDetails: {
    coordinates: "11.0168°N, 76.9558°E",
    elevation: "411m above sea level",
    views: [
      { direction: "North", description: "Residential Area" },
      { direction: "South", description: "Main Road View" },
      { direction: "East", description: "Garden View" },
      { direction: "West", description: "Commercial Area" },
    ],
    nearbyPlaces: [
      { name: "Brookefields Mall", distance: "2.5 km" },
      { name: "Coimbatore Medical College", distance: "3 km" },
      { name: "Tidel Park", distance: "5 km" },
      { name: "Coimbatore International Airport", distance: "12 km" },
    ],
  },
  analytics: {
    currentMarketValue: "$25,000,000",
    landValue: "$12,000,000",
    rentalYield: "3.2%",
    projections: [
      { period: "1 Year", value: "$26,500,000" },
      { period: "3 Years", value: "$30,000,000" },
      { period: "5 Years", value: "$35,000,000" },
    ],
    priceHistory: [
      { date: "1/1/2022", price: "$22,000,000", change: "6.8%" },
      { date: "1/1/2023", price: "$23,500,000", change: "6.4%" },
      { date: "1/1/2024", price: "$25,000,000" },
    ],
  },
  features: {
    security: [
      {
        title: "CCTV Surveillance",
        provider: "Hikvision",
        features: ["Night Vision", "Mobile App", "Cloud Storage"],
      },
      {
        title: "Smart Door Locks",
        provider: "Yale",
        features: ["Biometric", "Mobile Access", "Visitor Log"],
      },
    ],
    vastu: {
      score: 88,
      rooms: [
        { name: "Main Entrance", direction: "East", status: "Ideal" },
        { name: "Kitchen", direction: "South-East", status: "Ideal" },
        { name: "Master Bedroom", direction: "South-West", status: "Acceptable" },
      ],
    },
    uniqueFeatures: [
      "Prime RS Puram Location",
      "Smart Home Integration",
      "Vastu Compliant",
      "Solar Powered",
    ],
    specialFeatures: [
      {
        title: "AI-Optimized Layout",
        description: "Spatial design analyzed for natural light, ventilation, and energy efficiency.",
      },
      {
        title: "Smart Energy Management",
        description: "Integrated solar panels and smart metering for optimized consumption.",
      },
    ],
  },
}

export const PROPERTIES: PropertyDetail[] = [LUXURY_VILLA_RS_PURAM]

export function getPropertyById(id: string) {
  return PROPERTIES.find((p) => p.id === id)
}
