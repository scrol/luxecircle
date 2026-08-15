import { Card, CardContent } from "@/components/ui/card"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { IconWell, OrnamentDivider, toneAt } from "@/components/luxecircle/ornaments"
import { BRAND, INVESTMENT_THESIS } from "@/lib/luxecircle-data"
import { Brain, Building2, Palmtree, Sparkles, TrendingUp, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = { title: `Investment Thesis | ${BRAND.name}` }

const THESIS_ICONS = [Palmtree, Building2, Sparkles, Brain] as const

export default function InvestmentThesisPage() {
  return (
    <div>
      <section className="pb-10 pt-8 md:pb-14 md:pt-10">
        <div className="container max-w-3xl px-4">
          <IconWell icon={TrendingUp} tone="emerald" size="lg" />
          <h1 className="mt-6 font-display text-4xl tracking-tight md:text-6xl">Investment Thesis</h1>
          <OrnamentDivider className="mt-6 max-w-[160px]" />
          <p className="mt-5 text-lg text-muted-foreground">
            Why LuxeCircle focuses on curated, amenity-rich Goa formats — and how AI-assisted vetting supports ROI-led capital allocation.
          </p>
        </div>
      </section>
      <section className="pb-16">
        <div className="container max-w-3xl space-y-6 px-4">
          {INVESTMENT_THESIS.map((item, i) => {
            const Icon = THESIS_ICONS[i] ?? TrendingUp
            return (
              <Card key={item.title} className="border-border/80">
                <CardContent className="p-8">
                  <div className="mb-4 flex items-center justify-between">
                    <IconWell icon={Icon} tone={toneAt(i)} />
                    <span className="text-sm font-medium text-primary">0{i + 1}</span>
                  </div>
                  <h2 className="text-xl font-semibold">{item.title}</h2>
                  <p className="mt-3 text-muted-foreground">{item.body}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
      <section className="bg-muted/40 py-12 text-center">
        <Link href="/projects/chapora-river">
          <Button size="lg" className="mb-8 gap-2">
            View Chapora River <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex justify-center">
          <InvestorCtaGroup projectName="LuxeCircle - Chapora River" theme="light" />
        </div>
      </section>
    </div>
  )
}
