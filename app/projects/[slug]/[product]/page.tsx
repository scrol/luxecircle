import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { formatPriceINR, formatPricePerSqFt } from "@/lib/luxecircle-data"
import { getProductByPath, listProductParams } from "@/lib/server/projects"
import { ArrowLeft, Check, Percent, Ruler, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

type Props = { params: { slug: string; product: string } }

export const dynamic = "force-dynamic"

export async function generateStaticParams() {
  return listProductParams()
}

export async function generateMetadata({ params }: Props) {
  const found = await getProductByPath(params.slug, params.product)
  if (!found) return { title: "Product" }
  return {
    title: `${found.product.name} · ${found.project.name}`,
    description: found.product.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const found = await getProductByPath(params.slug, params.product)
  if (!found) notFound()
  const { project, product } = found
  const highlights = Array.isArray(product.highlights) ? product.highlights : []
  const profile = Array.isArray(product.investorProfile) ? product.investorProfile : []

  return (
    <div>
      <section className="relative min-h-[50vh] flex items-end overflow-hidden">
        <img src={product.image || project.heroImage} alt={product.name} className="absolute inset-0 object-cover w-full h-full" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10 px-4 py-16 text-white">
          <Link href={`/projects/${project.slug}`} className="inline-flex items-center text-sm text-white/80 hover:text-white mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />Back to {project.name}
          </Link>
          <Badge className="mb-3 bg-white/20 text-white border-0">{product.type}</Badge>
          <h1 className="text-3xl font-bold sm:text-4xl mb-2">{product.name}</h1>
          <p className="text-white/80">
            {project.name} · {product.sqft} sq ft · {product.viewType}
          </p>
        </div>
      </section>
      <section className="py-12 md:py-16">
        <div className="container px-4 grid gap-12 lg:grid-cols-3 max-w-5xl mx-auto">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Product Overview</h2>
              <p className="text-muted-foreground">{product.description}</p>
            </div>
            {highlights.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Investor Highlights</h2>
                <ul className="space-y-3">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {profile.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Ideal Investor Profile</h2>
                <div className="flex flex-wrap gap-2">
                  {profile.map((p) => (
                    <Badge key={p} variant="secondary">
                      {p}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <p className="text-xs uppercase text-muted-foreground">Starting Price</p>
                  <p className="text-2xl font-bold">{formatPriceINR(product.startingPrice)}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatPricePerSqFt(product.pricePerSqFt)} · {product.sqft} sq ft
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase text-muted-foreground flex items-center gap-1">
                    <Ruler className="w-3 h-3" />
                    Market Rate
                  </p>
                  <p className="font-semibold">{formatPricePerSqFt(project.marketPricePerSqFt)}+ in area</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-muted-foreground flex items-center gap-1">
                    <Percent className="w-3 h-3" />
                    Est. Rental Yield
                  </p>
                  <p className="font-semibold">{product.estimatedRentalYield}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-muted-foreground flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Possession
                  </p>
                  <p className="font-semibold">{project.completionTimeline}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-muted-foreground flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    AI Vetting
                  </p>
                  <p className="font-semibold">{project.aiVettingStatus}</p>
                </div>
                <p className="text-xs text-muted-foreground pt-2 border-t">
                  Estimated ROI based on market-backed analysis. Not a guarantee of returns.
                </p>
              </CardContent>
            </Card>
            <InvestorCtaGroup projectName={`${project.name} - ${product.name}`} theme="light" />
          </div>
        </div>
      </section>
    </div>
  )
}
