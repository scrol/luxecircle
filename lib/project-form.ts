import type { AiVettingStatus, CountrySlug, InvestmentProject, YieldPotential, ResalePotential } from "@/lib/luxecircle-data"

export type ProjectFormValues = {
  name: string
  slug: string
  formerName: string
  country: CountrySlug
  region: string
  market: string
  tagline: string
  location: string
  positioning: string
  description: string
  heroImage: string
  viewType: string
  productTypes: string
  startingPrice: string
  pricePerSqFt: string
  marketPricePerSqFt: string
  completionTimeline: string
  estimatedRentalYield: string
  amenityScore: string
  aiVettingStatus: AiVettingStatus
  rentalPotential: YieldPotential
  resalePotential: ResalePotential
  locationGrowthScore: string
  keyHighlights: string
  amenityLevel: string
  buyerTypes: string
  whyThisProject: string
  locationIntelligence: string
  marketComparison: string
  rentalYieldEstimate: string
  locationScore: string
  irregularityCheck: string
  pricingBenchmark: string
  roiPotential: string
  riskFlags: string
}

export function emptyProjectForm(): ProjectFormValues {
  return {
    name: "",
    slug: "",
    formerName: "",
    country: "india",
    region: "Goa",
    market: "",
    tagline: "",
    location: "",
    positioning: "",
    description: "",
    heroImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2070&auto=format&fit=crop",
    viewType: "",
    productTypes: "Studio Apartments, 1BHK Apartments",
    startingPrice: "",
    pricePerSqFt: "",
    marketPricePerSqFt: "",
    completionTimeline: "9–12 months",
    estimatedRentalYield: "8% – 10% (estimated)",
    amenityScore: "90",
    aiVettingStatus: "Vetted",
    rentalPotential: "High",
    resalePotential: "Strong",
    locationGrowthScore: "High",
    keyHighlights: "",
    amenityLevel: "Premium Gated Society",
    buyerTypes: "Investor, Lifestyle Buyer",
    whyThisProject: "",
    locationIntelligence: "",
    marketComparison: "",
    rentalYieldEstimate: "",
    locationScore: "85",
    irregularityCheck: "No critical title flags detected in AI-assisted review",
    pricingBenchmark: "",
    roiPotential: "",
    riskFlags: "Tourism seasonality",
  }
}

export function projectToForm(project: InvestmentProject): ProjectFormValues {
  return {
    name: project.name,
    slug: project.slug,
    formerName: project.formerName ?? "",
    country: project.country,
    region: project.region,
    market: project.market,
    tagline: project.tagline,
    location: project.location,
    positioning: project.positioning,
    description: project.description,
    heroImage: project.heroImage,
    viewType: project.viewType,
    productTypes: project.productTypes.join(", "),
    startingPrice: String(project.startingPrice),
    pricePerSqFt: String(project.pricePerSqFt),
    marketPricePerSqFt: String(project.marketPricePerSqFt),
    completionTimeline: project.completionTimeline,
    estimatedRentalYield: project.estimatedRentalYield,
    amenityScore: String(project.amenityScore),
    aiVettingStatus: project.aiVettingStatus,
    rentalPotential: project.rentalPotential,
    resalePotential: project.resalePotential,
    locationGrowthScore: project.locationGrowthScore,
    keyHighlights: project.keyHighlights.join("\n"),
    amenityLevel: project.investmentSnapshot.amenityLevel,
    buyerTypes: project.investmentSnapshot.buyerTypes.join(", "),
    whyThisProject: project.whyThisProject.join("\n"),
    locationIntelligence: project.locationIntelligence.join("\n"),
    marketComparison: project.aiAnalysis.marketComparison,
    rentalYieldEstimate: project.aiAnalysis.rentalYieldEstimate,
    locationScore: String(project.aiAnalysis.locationScore),
    irregularityCheck: project.aiAnalysis.irregularityCheck,
    pricingBenchmark: project.aiAnalysis.pricingBenchmark,
    roiPotential: project.aiAnalysis.roiPotential,
    riskFlags: project.aiAnalysis.riskFlags.join("\n"),
  }
}

function lines(value: string) {
  return value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
}

function csv(value: string) {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function formToProject(
  values: ProjectFormValues,
  existing?: InvestmentProject,
): InvestmentProject {
  const amenityScore = Number(values.amenityScore) || 0
  const locationScore = Number(values.locationScore) || 0
  const slug = values.slug.trim() || slugify(values.name)

  return {
    id: existing?.id ?? `project-${Date.now()}`,
    slug,
    name: values.name.trim(),
    formerName: values.formerName.trim() || undefined,
    country: values.country,
    region: values.region.trim(),
    market: values.market.trim(),
    tagline: values.tagline.trim(),
    location: values.location.trim(),
    positioning: values.positioning.trim(),
    description: values.description.trim(),
    heroImage: values.heroImage.trim(),
    gallery: existing?.gallery?.length ? existing.gallery : [values.heroImage.trim()],
    viewType: values.viewType.trim(),
    productTypes: csv(values.productTypes),
    startingPrice: Number(values.startingPrice) || 0,
    pricePerSqFt: Number(values.pricePerSqFt) || 0,
    marketPricePerSqFt: Number(values.marketPricePerSqFt) || 0,
    completionTimeline: values.completionTimeline.trim(),
    estimatedRentalYield: values.estimatedRentalYield.trim(),
    amenityScore,
    aiVettingStatus: values.aiVettingStatus,
    rentalPotential: values.rentalPotential,
    resalePotential: values.resalePotential,
    locationGrowthScore: values.locationGrowthScore.trim(),
    keyHighlights: lines(values.keyHighlights),
    amenities: existing?.amenities ?? [],
    products: existing?.products ?? [],
    investmentSnapshot: {
      buyerTypes: csv(values.buyerTypes),
      amenityLevel: values.amenityLevel.trim(),
    },
    whyThisProject: lines(values.whyThisProject),
    aiAnalysis: {
      marketComparison: values.marketComparison.trim(),
      rentalYieldEstimate: values.rentalYieldEstimate.trim() || values.estimatedRentalYield.trim(),
      amenityScore,
      locationScore,
      irregularityCheck: values.irregularityCheck.trim(),
      pricingBenchmark: values.pricingBenchmark.trim(),
      roiPotential: values.roiPotential.trim(),
      riskFlags: lines(values.riskFlags),
    },
    locationIntelligence: lines(values.locationIntelligence),
  }
}
