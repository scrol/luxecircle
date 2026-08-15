import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"
import { PROJECTS } from "../lib/luxecircle-data"

const prisma = new PrismaClient()

function toRow(p: (typeof PROJECTS)[number]) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    formerName: p.formerName ?? null,
    country: p.country,
    region: p.region,
    market: p.market,
    tagline: p.tagline,
    location: p.location,
    positioning: p.positioning,
    description: p.description,
    heroImage: p.heroImage,
    galleryJson: JSON.stringify(p.gallery),
    viewType: p.viewType,
    productTypesJson: JSON.stringify(p.productTypes),
    startingPrice: p.startingPrice,
    pricePerSqFt: p.pricePerSqFt,
    marketPricePerSqFt: p.marketPricePerSqFt,
    completionTimeline: p.completionTimeline,
    estimatedRentalYield: p.estimatedRentalYield,
    amenityScore: p.amenityScore,
    aiVettingStatus: p.aiVettingStatus,
    rentalPotential: p.rentalPotential,
    resalePotential: p.resalePotential,
    locationGrowthScore: p.locationGrowthScore,
    keyHighlightsJson: JSON.stringify(p.keyHighlights),
    amenitiesJson: JSON.stringify(p.amenities),
    productsJson: JSON.stringify(p.products),
    investmentSnapshotJson: JSON.stringify(p.investmentSnapshot),
    whyThisProjectJson: JSON.stringify(p.whyThisProject),
    aiAnalysisJson: JSON.stringify(p.aiAnalysis),
    locationIntelligenceJson: JSON.stringify(p.locationIntelligence),
    published: true,
  }
}

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@luxecircle.com"
  const password = process.env.ADMIN_PASSWORD || "ChangeMeNow!2026"
  const name = process.env.ADMIN_NAME || "LuxeCircle Admin"
  const passwordHash = await bcrypt.hash(password, 12)

  await prisma.adminUser.upsert({
    where: { email },
    create: { email, name, passwordHash },
    update: { name, passwordHash },
  })

  const projectCount = await prisma.project.count()
  if (projectCount === 0) {
    for (const project of PROJECTS) {
      await prisma.project.create({ data: toRow(project) })
    }
    console.log(`Seeded ${PROJECTS.length} project(s) and admin ${email}`)
  } else {
    console.log(`Skipped project seed (${projectCount} already in database). Admin ${email} upserted.`)
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
