export type CountrySlug = "india" | "sri-lanka"

export type CountryMarket = {
  slug: string
  name: string
  description: string
}

export type CountrySegment = {
  slug: string
  title: string
  tagline: string
  description: string
  highlights: string[]
  propertyTypes: string[]
  ctaLabel: string
}

export type CountryConfig = {
  slug: CountrySlug
  name: string
  flag: string
  heroImage: string
  tagline: string
  headline: string
  subHeadline: string
  markets: CountryMarket[]
  segments: CountrySegment[]
}

export const COUNTRIES: CountryConfig[] = [
  {
    slug: "india",
    name: "India",
    flag: "🇮🇳",
    heroImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop",
    tagline: "AI-vetted investment-grade real estate",
    headline: "Premium Goa real estate, priced below market.",
    subHeadline: "LuxeCircle India currently curates North Goa's highest-conviction projects — starting with riverside apartments in Siolim's fastest-developing corridor.",
    markets: [
      {
        slug: "goa",
        name: "Goa",
        description: "North Goa's Siolim–Chapora micro-market — river views, resort-grade amenities, and short-stay yield potential.",
      },
    ],
    segments: [
      {
        slug: "investment",
        title: "Investment Apartments",
        tagline: "Yield-led entry in Goa's premium corridors",
        description: "Curated apartment projects with AI-backed pricing benchmarks, rental yield modelling, and completion-timeline visibility.",
        highlights: [
          "Below-market entry pricing vs comparable projects",
          "Resort-grade amenity stacks that support ADR",
          "Fast completion timelines vs multi-year peers",
        ],
        propertyTypes: ["Studio", "1BHK", "Riverside Apartment"],
        ctaLabel: "Explore Goa Projects",
      },
    ],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    flag: "🇱🇰",
    heroImage: "https://images.unsplash.com/photo-1580541831076-2f3946f9444a?q=80&w=2070&auto=format&fit=crop",
    tagline: "Retire well. Invest smart.",
    headline: "Sri Lanka real estate for retirement living and growth investing.",
    subHeadline: "LuxeCircle Sri Lanka connects global buyers to move-in-ready retirement homes and high-upside investment properties — with end-to-end acquisition support.",
    markets: [
      { slug: "south-coast", name: "South Coast", description: "Beachfront and coastal retirement living." },
      { slug: "hill-country", name: "Hill Country", description: "Cool-climate retreats in Nuwara Eliya and Kandy corridors." },
      { slug: "colombo", name: "Colombo & Suburbs", description: "Urban growth and rental-yield investment zones." },
    ],
    segments: [
      {
        slug: "retirement",
        title: "Retirement Living",
        tagline: "Move-in-ready homes for your next chapter",
        description: "Beachside villas, hill-station retreats, and farmhouse estates — curated for retirees and lifestyle relocators who want turnkey move-in support, not construction risk.",
        highlights: [
          "Beachfront, hill-country & farmhouse formats",
          "Ready move-in and furnished options",
          "Visa, legal & property management support",
          "Managed maintenance for absentee owners",
        ],
        propertyTypes: ["Beach Villa", "Hill Retreat", "Farmhouse", "Gated Bungalow"],
        ctaLabel: "Explore Retirement Homes",
      },
      {
        slug: "growth-investment",
        title: "Growth Investment",
        tagline: "Capital appreciation in Sri Lanka's rising corridors",
        description: "Tourism-led coastal assets, Colombo suburban growth zones, and emerging freehold markets — vetted for upside potential, title clarity, and exit liquidity.",
        highlights: [
          "Tourism corridor & urban growth exposure",
          "AI-assisted title and pricing benchmarks",
          "Rental yield and resale potential scoring",
          "Investor-grade due diligence briefs",
        ],
        propertyTypes: ["Apartment", "Villa", "Land + Villa", "Commercial-Residential"],
        ctaLabel: "Explore Investment Properties",
      },
    ],
  },
]

export function getCountry(slug: string) {
  return COUNTRIES.find((c) => c.slug === slug)
}

export function getCountryLabel(slug: CountrySlug) {
  return COUNTRIES.find((c) => c.slug === slug)?.name ?? slug
}
