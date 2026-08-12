"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { PropertyDetail } from "@/lib/property-data"
import { BRAND, whatsappLink } from "@/lib/luxecircle-data"
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Check,
  Compass,
  Home,
  Info,
  Landmark,
  Ruler,
  Shield,
  Sofa,
  Sparkles,
  Thermometer,
  TrendingUp,
  Wind,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

function SectionCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <Card className={`border shadow-sm ${className}`}><CardContent className="p-6">{children}</CardContent></Card>
}

function DetailTab({ property }: { property: PropertyDetail }) {
  return (
    <div className="space-y-6">
      <SectionCard>
        <div className="flex items-center gap-2 mb-4">
          <Building2 className="w-5 h-5 text-rose-500" />
          <h3 className="font-semibold text-lg">Construction Details</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border bg-rose-50/50 p-4">
            <p className="text-xs text-muted-foreground mb-1">Structure Type</p>
            <p className="font-medium">{property.construction.structureType}</p>
            <p className="text-xs text-muted-foreground mt-1">Built in {property.construction.builtYear}</p>
          </div>
          <div className="rounded-lg border bg-rose-50/50 p-4">
            <p className="text-xs text-muted-foreground mb-1">Primary Material</p>
            <p className="font-medium">{property.construction.primaryMaterial}</p>
          </div>
          <div className="rounded-lg border bg-rose-50/50 p-4">
            <p className="text-xs text-muted-foreground mb-1">Quality Rating</p>
            <p className="font-medium">{property.construction.qualityRating}</p>
            <p className="text-xs text-muted-foreground mt-1">{property.construction.qualityNote}</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard>
        <div className="flex items-center gap-2 mb-4">
          <Info className="w-5 h-5 text-rose-500" />
          <h3 className="font-semibold text-lg">Interior Specifications</h3>
        </div>
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium mb-3">Flooring Details</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {property.interior.flooring.map((item) => (
                <div key={item.area} className="rounded-lg border p-4 flex items-start justify-between">
                  <div>
                    <p className="font-medium">{item.area}</p>
                    <p className="text-sm text-muted-foreground">Material: {item.material}</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0">{item.brand}</Badge>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-3">Woodwork Details</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {property.interior.woodwork.map((item) => (
                <div key={item.area} className="rounded-lg border p-4 flex items-start justify-between">
                  <div>
                    <p className="font-medium">{item.area}</p>
                    <p className="text-sm text-muted-foreground">Material: {item.material}</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0">{item.brand}</Badge>
                </div>
              ))}
            </div>
          </div>
          <Button variant="outline" className="w-full gap-2 bg-transparent">
            <Sofa className="w-4 h-4" />
            View Furniture List
          </Button>
        </div>
      </SectionCard>

      <SectionCard>
        <div className="flex items-center gap-2 mb-4">
          <Thermometer className="w-5 h-5 text-rose-500" />
          <h3 className="font-semibold text-lg">Environmental Factors</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 mb-6">
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground mb-1">Temperature</p>
            <p className="text-2xl font-semibold flex items-center gap-2">
              {property.environmental.temperature}
              <Thermometer className="w-5 h-5 text-orange-500" />
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground mb-1">Humidity</p>
            <p className="text-2xl font-semibold flex items-center gap-2">
              {property.environmental.humidity}
              <Wind className="w-5 h-5 text-blue-500" />
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground mb-1">Air Quality</p>
            <div className="flex items-center justify-between mb-2">
              <p className="text-2xl font-semibold">{property.environmental.airQuality}</p>
              <Badge variant="secondary">{property.environmental.airQualityLabel}</Badge>
            </div>
            <Progress value={property.environmental.airQuality} className="h-2 [&>div]:bg-rose-500" />
          </div>
        </div>
        <div className="border-t pt-4">
          <div className="flex items-center gap-2 mb-3">
            <Wind className="w-4 h-4 text-rose-500" />
            <p className="font-medium">Air Quality & Wind Flow</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="font-medium">Air Quality Index</p>
              <p className="text-sm text-muted-foreground">AQI: {property.environmental.aqi}</p>
            </div>
            <div>
              <p className="font-medium">Wind Flow</p>
              <p className="text-sm text-muted-foreground">{property.environmental.windFlow}</p>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  )
}

function LocationTab({ property }: { property: PropertyDetail }) {
  return (
    <SectionCard>
      <div className="flex items-center gap-2 mb-6">
        <Compass className="w-5 h-5 text-rose-500" />
        <h3 className="font-semibold text-lg">Location Details</h3>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 mb-6 pb-6 border-b">
        <div>
          <p className="font-medium mb-1">Coordinates</p>
          <p className="text-sm text-muted-foreground">{property.locationDetails.coordinates}</p>
        </div>
        <div>
          <p className="font-medium mb-1">Elevation</p>
          <p className="text-sm text-muted-foreground">{property.locationDetails.elevation}</p>
        </div>
      </div>
      <div className="mb-6 pb-6 border-b">
        <p className="font-medium mb-4">Views</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {property.locationDetails.views.map((view) => (
            <div key={view.direction}>
              <p className="font-medium">{view.direction}</p>
              <p className="text-sm text-muted-foreground">{view.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="font-medium mb-4">Nearby Places</p>
        <div className="space-y-3">
          {property.locationDetails.nearbyPlaces.map((place) => (
            <div key={place.name} className="flex items-center justify-between">
              <span className="text-sm">{place.name}</span>
              <Badge variant="secondary">{place.distance}</Badge>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  )
}

function AnalyticsTab({ property }: { property: PropertyDetail }) {
  return (
    <SectionCard>
      <div className="flex items-center gap-2 mb-6">
        <Landmark className="w-5 h-5 text-rose-500" />
        <h3 className="font-semibold text-lg">Market Analysis</h3>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 mb-6 pb-6 border-b">
        <div>
          <p className="text-sm text-muted-foreground">Current Market Value</p>
          <p className="font-medium">{property.analytics.currentMarketValue}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Land Value</p>
          <p className="font-medium">{property.analytics.landValue}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Rental Yield</p>
          <p className="font-medium">{property.analytics.rentalYield}</p>
        </div>
      </div>
      <div className="mb-6 pb-6 border-b">
        <p className="font-medium mb-4">Price Projections</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {property.analytics.projections.map((proj) => (
            <div key={proj.period}>
              <p className="text-sm text-muted-foreground">{proj.period}</p>
              <p className="font-medium">{proj.value}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="font-medium mb-4">Price History</p>
        <div className="space-y-3">
          {property.analytics.priceHistory.map((entry) => (
            <div key={entry.date} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground w-20">{entry.date}</span>
                <span className="font-medium">{entry.price}</span>
              </div>
              {entry.change && (
                <span className="flex items-center gap-1 text-sm text-emerald-600 font-medium">
                  <TrendingUp className="w-4 h-4" />
                  {entry.change}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  )
}

function FeaturesTab({ property }: { property: PropertyDetail }) {
  return (
    <div className="space-y-6">
      <SectionCard>
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-rose-500" />
          <h3 className="font-semibold text-lg">Security Features</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {property.features.security.map((item) => (
            <div key={item.title} className="rounded-lg border p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-rose-500" />
                <p className="font-medium">{item.title}</p>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Provider: {item.provider}</p>
              <div className="flex flex-wrap gap-2">
                {item.features.map((f) => (
                  <Badge key={f} variant="secondary" className="gap-1 font-normal">
                    <Check className="w-3 h-3" />
                    {f}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-rose-500" />
          <h3 className="font-semibold text-lg">Vastu Analysis</h3>
        </div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium">Vastu Score</p>
          <p className="font-semibold">{property.features.vastu.score}/100</p>
        </div>
        <Progress value={property.features.vastu.score} className="h-2 mb-6 [&>div]:bg-rose-500" />
        <div className="grid gap-3 sm:grid-cols-3">
          {property.features.vastu.rooms.map((room) => (
            <div key={room.name} className="rounded-lg border p-4">
              <p className="font-medium">{room.name}</p>
              <p className="text-sm text-muted-foreground">Direction: {room.direction}</p>
              <Badge variant="secondary" className="mt-2">{room.status}</Badge>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard>
        <p className="font-semibold text-lg mb-4">Unique Features</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {property.features.uniqueFeatures.map((f) => (
            <Badge key={f} className="bg-rose-500 hover:bg-rose-500 text-white border-0 px-3 py-1">{f}</Badge>
          ))}
        </div>
        <p className="font-medium mb-4">Unique Features</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {property.features.specialFeatures.map((f) => (
            <div key={f.title} className="rounded-lg border p-4">
              <p className="font-medium mb-1">{f.title}</p>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}

export function PropertyDetailView({ property }: { property: PropertyDetail }) {
  const [activeImage, setActiveImage] = useState(0)

  return (
    <div className="property-detail-theme">
      <div className="container px-4 pt-24 pb-16">
        <Link href="/properties" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Properties
        </Link>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border">
              <img
                src={property.images[activeImage]}
                alt={property.title}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {property.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition-colors ${activeImage === i ? "border-rose-500" : "border-transparent"}`}
                >
                  <img src={img} alt={`${property.title} - Image ${i + 1}`} className="object-cover w-full h-full" />
                </button>
              ))}
            </div>
          </div>

          {/* Info + Tabs */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-rose-100 text-rose-700 hover:bg-rose-100 border-0">{property.locationTag}</Badge>
              <Badge variant="secondary">{property.status}</Badge>
              <Badge variant="secondary">{property.type}</Badge>
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">{property.title}</h1>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border p-4 flex items-center gap-3">
                <BedDouble className="w-5 h-5 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-xl font-semibold">{property.bedrooms}</p>
                  <p className="text-xs text-muted-foreground">Bedrooms</p>
                </div>
              </div>
              <div className="rounded-lg border p-4 flex items-center gap-3">
                <Bath className="w-5 h-5 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-xl font-semibold">{property.bathrooms}</p>
                  <p className="text-xs text-muted-foreground">Bathrooms</p>
                </div>
              </div>
              <div className="rounded-lg border p-4 flex items-center gap-3">
                <Ruler className="w-5 h-5 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-xl font-semibold">{property.sqft.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Sq Ft</p>
                </div>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">{property.description}</p>

            <div className="rounded-xl border bg-gradient-to-br from-rose-50 to-pink-50/50 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Price</span>
                <span className="text-3xl font-bold">{property.priceDisplay}</span>
              </div>
              <Button
                asChild
                className="w-full h-12 bg-rose-500 hover:bg-rose-600 text-white text-base"
              >
                <a
                  href={whatsappLink(`Hi ${BRAND.name}, I'd like to schedule a viewing for ${property.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Schedule Viewing
                </a>
              </Button>
            </div>

            <Tabs defaultValue="details" className="w-full">
              <TabsList>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="location">Location</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
              </TabsList>
              <TabsContent value="details"><DetailTab property={property} /></TabsContent>
              <TabsContent value="location"><LocationTab property={property} /></TabsContent>
              <TabsContent value="analytics"><AnalyticsTab property={property} /></TabsContent>
              <TabsContent value="features"><FeaturesTab property={property} /></TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
