import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatPriceINR } from "@/lib/luxecircle-data"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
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
    <article className="group flex h-full flex-col overflow-hidden border border-border/80 bg-white/80">
      <Link href={item.href} className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <Badge className="rounded-sm bg-background/90 text-foreground hover:bg-background/90">{item.countryLabel}</Badge>
          <Badge variant="secondary" className="rounded-sm">
            {item.status}
          </Badge>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3 text-sm text-muted-foreground">
          <span>{item.meta}</span>
          <span className="shrink-0 font-medium text-foreground">{formatPriceINR(item.price)}</span>
        </div>
        <h3 className="font-display text-2xl leading-tight tracking-tight">
          <Link href={item.href} className="hover:opacity-80">
            {item.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
        <p className="mt-4 text-xs text-primary">
          {item.appreciation} · Est. yield {item.yieldLabel}
        </p>
        <div className="mt-auto pt-5">
          <Button asChild variant="outline" className="w-full rounded-sm">
            <Link href={item.href}>
              View project <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
