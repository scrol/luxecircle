import { Button } from "@/components/ui/button"
import { BRAND, whatsappLink } from "@/lib/luxecircle-data"
import Link from "next/link"
import { MessageCircle, TrendingUp } from "lucide-react"

export function HeroCtas() {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      <Button asChild size="lg" className="h-12 px-8"><Link href="/listings"><TrendingUp className="w-4 h-4 mr-2" />Explore AI-Vetted Properties</Link></Button>
      <Button asChild size="lg" variant="outline" className="h-12 px-8 border-white/30 text-white hover:bg-white/10 bg-transparent"><Link href="/projects/chapora-river">View Investment Opportunities</Link></Button>
    </div>
  )
}

export function InvestorCtaGroup({ projectName = BRAND.name, theme = "dark" }: { projectName?: string; theme?: "dark" | "light" }) {
  const msg = (action: string) => `Hi ${BRAND.name}, I'm interested in ${projectName}. ${action}.`
  const outline = theme === "dark" ? "border-white/30 text-white hover:bg-white/10 bg-transparent" : "bg-transparent"
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild><a href={whatsappLink(msg("Request full investment analysis"))} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4 mr-2" />Request Investment Deck</a></Button>
      <Button asChild variant="outline" className={outline}><a href={whatsappLink(msg("Book a site visit"))} target="_blank" rel="noopener noreferrer">Book Site Visit</a></Button>
      <Button asChild variant="outline" className={outline}><Link href="/contact">Get ROI Estimate</Link></Button>
    </div>
  )
}
