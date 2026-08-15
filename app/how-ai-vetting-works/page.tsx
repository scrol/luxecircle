import { Card, CardContent } from "@/components/ui/card"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { HeroGeometry, IconWell, MeshGlow, OrnamentDivider, toneAt } from "@/components/luxecircle/ornaments"
import { AI_VETTING_STEPS, BRAND } from "@/lib/luxecircle-data"
import {
  AlertTriangle,
  BarChart3,
  Building2,
  FileSearch,
  MapPinned,
  Percent,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react"

export const metadata = { title: `How AI Vetting Works | ${BRAND.name}` }

const STEP_ICONS = [FileSearch, BarChart3, Percent, MapPinned, Sparkles, Building2, AlertTriangle, UserCheck] as const

export default function HowAiVettingPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[hsl(210,28%,8%)] pb-16 pt-28 text-white md:pb-24 md:pt-36">
        <MeshGlow />
        <HeroGeometry className="right-[-8%] top-8 hidden h-80 w-80 md:block" />
        <div className="container relative z-10 max-w-3xl px-4">
          <IconWell icon={ShieldCheck} className="h-14 w-14 border-white/25 bg-white/5 text-[hsl(36,35%,68%)]" iconClassName="h-7 w-7" />
          <h1 className="mt-6 font-display text-4xl tracking-tight md:text-6xl">How AI Vetting Works</h1>
          <OrnamentDivider light className="mt-6 max-w-[160px]" />
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            AI-assisted vetting improves risk visibility and investment clarity — not a substitute for professional legal or financial diligence.
          </p>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="container mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
          {AI_VETTING_STEPS.map((s, i) => {
            const Icon = STEP_ICONS[i] ?? ShieldCheck
            return (
              <Card key={s.step} className="overflow-hidden border-border/80">
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <IconWell icon={Icon} tone={toneAt(i)} />
                    <span className="font-display text-3xl text-primary/30">{s.step}</span>
                  </div>
                  <h2 className="text-lg font-semibold">{s.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
      <section className="border-t bg-muted/30 py-12">
        <div className="container px-4 text-center">
          <InvestorCtaGroup theme="light" />
        </div>
      </section>
    </div>
  )
}
