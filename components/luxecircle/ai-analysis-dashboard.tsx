import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { InvestmentProject } from "@/lib/luxecircle-data"
import { AlertTriangle, BarChart3, Percent, Shield, Sparkles, TrendingUp } from "lucide-react"

export function AiAnalysisDashboard({ project }: { project: InvestmentProject }) {
  const a = project.aiAnalysis
  const flags = Array.isArray(a?.riskFlags) ? a.riskFlags : []
  const amenity = Number(a?.amenityScore) || 0
  const location = Number(a?.locationScore) || 0
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container px-4">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-2">AI Investment Analysis</p>
          <h2 className="text-3xl font-bold">Market-backed intelligence</h2>
          <p className="mt-4 text-muted-foreground">Estimated figures based on AI-assisted vetting and market-backed analysis. Not a guarantee of returns.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {[
            { icon: BarChart3, label: "Market Comparison", value: a?.marketComparison || "—" },
            { icon: Percent, label: "Rental Yield", value: a?.rentalYieldEstimate || "—" },
            { icon: Sparkles, label: "Pricing Benchmark", value: a?.pricingBenchmark || "—" },
            { icon: TrendingUp, label: "ROI Potential", value: a?.roiPotential || "—" },
          ].map((item) => (
            <Card key={item.label}><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground flex items-center gap-2"><item.icon className="w-4 h-4" />{item.label}</CardTitle></CardHeader><CardContent><p className="text-sm font-medium">{item.value}</p></CardContent></Card>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader><CardTitle className="text-lg">Score Breakdown</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div><div className="flex justify-between text-sm mb-2"><span>Amenity Score</span><span className="font-semibold">{amenity}/100</span></div><Progress value={amenity} /></div>
              <div><div className="flex justify-between text-sm mb-2"><span>Location Score</span><span className="font-semibold">{location}/100</span></div><Progress value={location} /></div>
              <div className="pt-2 border-t"><p className="text-sm text-muted-foreground flex items-center gap-2"><Shield className="w-4 h-4" /> Irregularity Check</p><p className="text-sm font-medium mt-1">{a?.irregularityCheck || "—"}</p></div>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-lg flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-amber-600" />Risk Visibility Summary</CardTitle></CardHeader>
            <CardContent><ul className="space-y-3">{flags.map((f) => (<li key={f} className="flex items-start gap-3 text-sm p-3 rounded-lg bg-muted"><AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />{f}</li>))}</ul></CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
