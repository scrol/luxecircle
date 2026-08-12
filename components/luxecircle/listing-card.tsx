import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { formatPriceINR } from "@/lib/luxecircle-data"
import { ArrowRight, Brain, TrendingUp } from "lucide-react"
import Link from "next/link"

export type ListingCardItem = {
  href: string
  title: string
  description: string
  image: string
  location: string
  country: string
  countryLabel: string
  type: string
  price: number
  pricePerSqFt: number
  yieldLabel: string
  amenityScore: number
  aiScore: number
  status: string
  meta: string
  appreciation: string
}

export function ListingCard({ item }: { item: ListingCardItem }) {
  return (
    <Card className="overflow-hidden group">
      <Link href={item.href}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge className="bg-primary/90 hover:bg-primary/90" variant="default">
              <Brain className="w-3 h-3 mr-1" />
              AI Score: {item.aiScore}
            </Badge>
            <Badge className="bg-background/90 hover:bg-background/90 text-foreground border" variant="secondary">
              {item.countryLabel}
            </Badge>
          </div>
          <Badge className="absolute top-4 right-4 bg-background/80 hover:bg-background/80" variant="secondary">
            {item.status}
          </Badge>
        </div>
      </Link>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm text-muted-foreground">{item.meta}</div>
          <div className="text-sm font-semibold">{formatPriceINR(item.price)}</div>
        </div>
        <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
        <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        <div className="flex items-center gap-2 mb-4 p-2 bg-primary/5 rounded-lg">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span className="text-xs text-primary font-medium">
            {item.appreciation} · Est. yield {item.yieldLabel}
          </span>
        </div>
        <Link href={item.href}>
          <Button variant="outline" className="w-full gap-2 bg-transparent">
            View Project
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
