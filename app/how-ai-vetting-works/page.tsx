import { Card, CardContent } from "@/components/ui/card"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { AI_VETTING_STEPS, BRAND } from "@/lib/luxecircle-data"
import { ShieldCheck } from "lucide-react"

export const metadata = { title: `How AI Vetting Works | ${BRAND.name}` }

export default function HowAiVettingPage() {
  return (
    <div>
      <section className="py-16 md:py-24 luxe-gradient text-white">
        <div className="container px-4 max-w-3xl">
          <ShieldCheck className="w-12 h-12 text-[hsl(38,65%,58%)] mb-6" />
          <h1 className="text-4xl font-bold mb-4">How AI Vetting Works</h1>
          <p className="text-lg text-white/80">AI-assisted vetting improves risk visibility and investment clarity — not a substitute for professional legal or financial diligence.</p>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="container px-4 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
          {AI_VETTING_STEPS.map((s) => (
            <Card key={s.step}><CardContent className="p-6"><span className="text-3xl font-bold text-primary/30">{s.step}</span><h2 className="text-lg font-semibold mt-2 mb-2">{s.title}</h2><p className="text-sm text-muted-foreground">{s.description}</p></CardContent></Card>
          ))}
        </div>
      </section>
      <section className="py-12 border-t bg-muted/30"><div className="container px-4 text-center"><InvestorCtaGroup theme="light" /></div></section>
    </div>
  )
}
