import { Card, CardContent } from "@/components/ui/card"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { BRAND, INVESTMENT_THESIS } from "@/lib/luxecircle-data"
import { TrendingUp } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const metadata = { title: `Investment Thesis | ${BRAND.name}` }

export default function InvestmentThesisPage() {
  return (
    <div>
      <section className="py-16 md:py-24"><div className="container px-4 max-w-3xl"><TrendingUp className="w-12 h-12 text-primary mb-6" /><h1 className="text-4xl font-bold mb-4">Investment Thesis</h1><p className="text-lg text-muted-foreground">Why LuxeCircle focuses on curated, amenity-rich Goa formats — and how AI-assisted vetting supports ROI-led capital allocation.</p></div></section>
      <section className="pb-16"><div className="container px-4 max-w-3xl space-y-6">{INVESTMENT_THESIS.map((item, i) => (<Card key={item.title}><CardContent className="p-8"><span className="text-sm font-medium text-primary">0{i + 1}</span><h2 className="text-xl font-semibold mt-2 mb-3">{item.title}</h2><p className="text-muted-foreground">{item.body}</p></CardContent></Card>))}</div></section>
      <section className="py-12 bg-muted/40 text-center"><Link href="/projects/chapora-river"><Button size="lg" className="gap-2 mb-8">View Chapora River <ArrowRight className="w-4 h-4" /></Button></Link><div className="flex justify-center"><InvestorCtaGroup projectName="LuxeCircle - Chapora River" theme="light" /></div></section>
    </div>
  )
}
