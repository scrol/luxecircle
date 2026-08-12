import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { COUNTRIES } from "@/lib/countries-data"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CountrySelector({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid gap-6 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} max-w-4xl mx-auto`}>
      {COUNTRIES.map((country) => (
        <Card key={country.slug} className="overflow-hidden group hover:shadow-lg transition-shadow">
          <div className="relative aspect-[16/9] overflow-hidden">
            <img src={country.heroImage} alt={country.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-2xl font-semibold">{country.flag} {country.name}</p>
              <p className="text-sm text-white/80 mt-1">{country.tagline}</p>
            </div>
          </div>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{country.subHeadline}</p>
            <Link href={`/${country.slug}`}>
              <Button className="w-full gap-2">
                Explore {country.name}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
