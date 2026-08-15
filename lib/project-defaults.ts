import type { InvestmentProject } from "@/lib/luxecircle-data"

export function emptyAiAnalysis(amenityScore = 0) {
  return {
    marketComparison: "",
    rentalYieldEstimate: "",
    amenityScore,
    locationScore: 0,
    irregularityCheck: "",
    pricingBenchmark: "",
    roiPotential: "",
    riskFlags: [] as string[],
  }
}

export function normalizeProject(project: InvestmentProject): InvestmentProject {
  const amenities = Array.isArray(project.amenities) ? project.amenities : []
  const products = Array.isArray(project.products) ? project.products : []
  const keyHighlights = Array.isArray(project.keyHighlights) ? project.keyHighlights : []
  const whyThisProject = Array.isArray(project.whyThisProject) ? project.whyThisProject : []
  const locationIntelligence = Array.isArray(project.locationIntelligence) ? project.locationIntelligence : []
  const gallery = Array.isArray(project.gallery) ? project.gallery : []
  const productTypes = Array.isArray(project.productTypes) ? project.productTypes : []
  const ai = project.aiAnalysis || emptyAiAnalysis(project.amenityScore)

  return {
    ...project,
    gallery,
    productTypes,
    keyHighlights,
    amenities,
    products,
    whyThisProject,
    locationIntelligence,
    investmentSnapshot: {
      buyerTypes: project.investmentSnapshot?.buyerTypes?.length ? project.investmentSnapshot.buyerTypes : [],
      amenityLevel: project.investmentSnapshot?.amenityLevel || "—",
    },
    aiAnalysis: {
      ...emptyAiAnalysis(project.amenityScore),
      ...ai,
      amenityScore: Number(ai.amenityScore) || project.amenityScore || 0,
      locationScore: Number(ai.locationScore) || 0,
      riskFlags: Array.isArray(ai.riskFlags) ? ai.riskFlags : [],
    },
  }
}
