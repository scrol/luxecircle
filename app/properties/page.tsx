import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PROPERTIES } from "@/lib/property-data"
import { ArrowRight, Bath, BedDouble, Brain, MapPin, Ruler } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Properties | LuxeCircle",
  description: "Browse AI-curated luxury properties with detailed analytics, location intelligence, and feature insights.",
}

export default function PropertiesPage() {
  return (
    <div className="container px-4 pt-24 pb-16">
      <div className="max-w-2xl mx-auto mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Properties</h1>
        <p className="mt-4 text-muted-foreground">
          Explore our collection of AI-curated luxury properties with full investment analytics
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
        {PROPERTIES.map((property) => (
          <Card key={property.id} className="overflow-hidden group">
            <Link href={`/properties/${property.id}`}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-rose-500 hover:bg-rose-500 text-white border-0 gap-1">
                    <Brain className="w-3 h-3" />
                    AI Curated
                  </Badge>
                </div>
                <Badge className="absolute top-4 right-4 bg-background/80 hover:bg-background/80" variant="secondary">
                  {property.status}
                </Badge>
              </div>
            </Link>
            <CardContent className="p-6">
              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                <MapPin className="w-4 h-4" />
                {property.location}
              </div>
              <h3 className="text-xl font-semibold mb-3">{property.title}</h3>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1"><BedDouble className="w-4 h-4" />{property.bedrooms}</span>
                <span className="flex items-center gap-1"><Bath className="w-4 h-4" />{property.bathrooms}</span>
                <span className="flex items-center gap-1"><Ruler className="w-4 h-4" />{property.sqft.toLocaleString()} sq ft</span>
              </div>
              <p className="text-lg font-bold mb-4">{property.priceDisplay}</p>
              <Link href={`/properties/${property.id}`}>
                <Button variant="outline" className="w-full gap-2 bg-transparent">
                  View Property
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
