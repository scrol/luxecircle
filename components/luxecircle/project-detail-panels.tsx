"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ProjectListingDetail } from "@/lib/project-detail-data"
import { BRAND, formatPriceINR, formatPricePerSqFt, whatsappLink, type InvestmentProject } from "@/lib/luxecircle-data"
import {
  Building2,
  Check,
  Compass,
  Home,
  Info,
  Landmark,
  Shield,
  Sofa,
  Sparkles,
  Thermometer,
  TrendingUp,
  Wind,
} from "lucide-react"
import Link from "next/link"

function Panel({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl border border-border/80 bg-white p-5 md:p-6">{children}</div>
}

function SectionTitle({ icon: Icon, title }: { icon: React.ComponentType<{ className?: string }>; title: string }) {
  return (
    <div className="mb-5 flex items-center gap-2">
      <Icon className="h-5 w-5 text-primary" />
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
    </div>
  )
}

function DetailsPanel({ detail }: { detail: ProjectListingDetail }) {
  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle icon={Building2} title="Construction Details" />
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-border/70 bg-secondary/40 p-4">
            <p className="text-xs text-muted-foreground">Structure Type</p>
            <p className="mt-1 font-medium">{detail.construction.structureType}</p>
            <p className="mt-1 text-xs text-muted-foreground">{detail.construction.builtYear}</p>
          </div>
          <div className="rounded-lg border border-border/70 bg-secondary/40 p-4">
            <p className="text-xs text-muted-foreground">Primary Material</p>
            <p className="mt-1 font-medium">{detail.construction.primaryMaterial}</p>
          </div>
          <div className="rounded-lg border border-border/70 bg-secondary/40 p-4">
            <p className="text-xs text-muted-foreground">Quality Rating</p>
            <p className="mt-1 font-medium">{detail.construction.qualityRating}</p>
            <p className="mt-1 text-xs text-muted-foreground">{detail.construction.qualityNote}</p>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle icon={Info} title="Interior Specifications" />
        <div className="space-y-6">
          <div>
            <p className="mb-3 text-sm font-medium">Flooring Details</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {detail.interior.flooring.map((item) => (
                <div key={item.area} className="flex items-start justify-between gap-3 rounded-lg border border-border/70 p-4">
                  <div>
                    <p className="font-medium">{item.area}</p>
                    <p className="text-sm text-muted-foreground">Material: {item.material}</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0 rounded-full">
                    {item.brand}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-medium">Woodwork Details</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {detail.interior.woodwork.map((item) => (
                <div key={item.area} className="flex items-start justify-between gap-3 rounded-lg border border-border/70 p-4">
                  <div>
                    <p className="font-medium">{item.area}</p>
                    <p className="text-sm text-muted-foreground">Material: {item.material}</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0 rounded-full">
                    {item.brand}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
          <Button asChild variant="outline" className="w-full gap-2 rounded-sm bg-transparent">
            <Link href="/contact">
              <Sofa className="h-4 w-4" />
              Request furniture & fit-out list
            </Link>
          </Button>
        </div>
      </Panel>

      <Panel>
        <SectionTitle icon={Thermometer} title="Environmental Factors" />
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-border/70 p-4">
            <p className="text-xs text-muted-foreground">Temperature</p>
            <p className="mt-1 flex items-center gap-2 text-2xl font-semibold">
              {detail.environmental.temperature}
              <Thermometer className="h-5 w-5 text-orange-500" />
            </p>
          </div>
          <div className="rounded-lg border border-border/70 p-4">
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="mt-1 flex items-center gap-2 text-2xl font-semibold">
              {detail.environmental.humidity}
              <Wind className="h-5 w-5 text-blue-500" />
            </p>
          </div>
          <div className="rounded-lg border border-border/70 p-4">
            <p className="text-xs text-muted-foreground">Air Quality</p>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-2xl font-semibold">{detail.environmental.airQuality}</p>
              <Badge variant="secondary" className="rounded-full">
                {detail.environmental.airQualityLabel}
              </Badge>
            </div>
            <Progress value={detail.environmental.airQuality} className="h-2 [&>div]:bg-primary" />
          </div>
        </div>
        <div className="border-t border-border/70 pt-4">
          <div className="mb-3 flex items-center gap-2">
            <Wind className="h-4 w-4 text-primary" />
            <p className="font-medium">Air Quality & Wind Flow</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="font-medium">Air Quality Index</p>
              <p className="text-sm text-muted-foreground">AQI: {detail.environmental.aqi}</p>
            </div>
            <div>
              <p className="font-medium">Wind Flow</p>
              <p className="text-sm text-muted-foreground">{detail.environmental.windFlow}</p>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  )
}

function LocationPanel({ detail }: { detail: ProjectListingDetail }) {
  return (
    <Panel>
      <SectionTitle icon={Compass} title="Location Details" />
      <div className="mb-6 grid gap-6 border-b border-border/70 pb-6 sm:grid-cols-2">
        <div>
          <p className="mb-1 font-medium">Coordinates</p>
          <p className="text-sm text-muted-foreground">{detail.locationDetails.coordinates}</p>
        </div>
        <div>
          <p className="mb-1 font-medium">Elevation</p>
          <p className="text-sm text-muted-foreground">{detail.locationDetails.elevation}</p>
        </div>
      </div>
      <div className="mb-6 border-b border-border/70 pb-6">
        <p className="mb-4 font-medium">Views</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {detail.locationDetails.views.map((view) => (
            <div key={view.direction}>
              <p className="font-medium">{view.direction}</p>
              <p className="text-sm text-muted-foreground">{view.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-4 font-medium">Nearby Places</p>
        <div className="space-y-3">
          {detail.locationDetails.nearbyPlaces.map((place) => (
            <div key={place.name} className="flex items-center justify-between gap-3">
              <span className="text-sm">{place.name}</span>
              <Badge variant="secondary" className="rounded-full">
                {place.distance}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

function AnalyticsPanel({ detail }: { detail: ProjectListingDetail }) {
  return (
    <Panel>
      <SectionTitle icon={Landmark} title="Market Analysis" />
      <div className="mb-6 grid gap-4 border-b border-border/70 pb-6 sm:grid-cols-3">
        <div>
          <p className="text-sm text-muted-foreground">Current Market Value</p>
          <p className="mt-1 font-medium">{detail.analytics.currentMarketValue}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Land / Scarcity Value</p>
          <p className="mt-1 font-medium">{detail.analytics.landValue}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Rental Yield</p>
          <p className="mt-1 font-medium">{detail.analytics.rentalYield}</p>
        </div>
      </div>
      <div className="mb-6 border-b border-border/70 pb-6">
        <p className="mb-4 font-medium">Price Projections</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {detail.analytics.projections.map((proj) => (
            <div key={proj.period}>
              <p className="text-sm text-muted-foreground">{proj.period}</p>
              <p className="mt-1 font-medium">{proj.value}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-4 font-medium">Price History</p>
        <div className="space-y-3">
          {detail.analytics.priceHistory.map((entry) => (
            <div key={`${entry.date}-${entry.price}`} className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
                <span className="w-28 text-sm text-muted-foreground">{entry.date}</span>
                <span className="font-medium">{entry.price}</span>
              </div>
              {entry.change && (
                <span className="flex items-center gap-1 text-sm font-medium text-emerald-700">
                  <TrendingUp className="h-4 w-4" />
                  {entry.change}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

function FeaturesPanel({ detail }: { detail: ProjectListingDetail }) {
  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle icon={Shield} title="Security Features" />
        <div className="grid gap-4 sm:grid-cols-2">
          {detail.features.security.map((item) => (
            <div key={item.title} className="rounded-lg border border-border/70 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <p className="font-medium">{item.title}</p>
              </div>
              <p className="mb-3 text-sm text-muted-foreground">Provider: {item.provider}</p>
              <div className="flex flex-wrap gap-2">
                {item.features.map((f) => (
                  <Badge key={f} variant="secondary" className="gap-1 rounded-full font-normal">
                    <Check className="h-3 w-3" />
                    {f}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle icon={Sparkles} title="Vastu Analysis" />
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-medium">Vastu Score</p>
          <Badge variant="secondary" className="rounded-full">
            {detail.features.vastu.score}/100
          </Badge>
        </div>
        <Progress value={detail.features.vastu.score} className="mb-6 h-2 [&>div]:bg-primary" />
        <div className="grid gap-3 sm:grid-cols-3">
          {detail.features.vastu.rooms.map((room) => (
            <div key={room.name} className="rounded-lg border border-border/70 p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium">{room.name}</p>
                <Badge variant="secondary" className="rounded-full">
                  {room.status}
                </Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">Direction: {room.direction}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <p className="mb-4 text-lg font-semibold tracking-tight">Unique Features</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {detail.features.uniqueFeatures.map((f) => (
            <Badge key={f} className="rounded-full border-0 bg-primary px-3 py-1 text-primary-foreground hover:bg-primary">
              {f}
            </Badge>
          ))}
        </div>
        <p className="mb-4 font-medium">Special Features</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {detail.features.specialFeatures.map((f) => (
            <div key={f.title} className="rounded-lg border border-border/70 p-4">
              <p className="mb-1 font-medium">{f.title}</p>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}

export function ProjectDetailPanels({
  project,
  detail,
}: {
  project: InvestmentProject
  detail: ProjectListingDetail
}) {
  return (
    <section className="section-pad border-b bg-white/60">
      <div className="container px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">Listing intelligence</p>
          <h2 className="display-title mt-3">Details · Location · Analytics · Features</h2>
          <p className="prose-muted mt-4">
            Spec sheets, micro-location context, market maths, and feature diligence — in one place.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-5">
          <div className="rounded-xl border border-border/80 bg-gradient-to-br from-secondary/60 to-white p-5 md:p-6">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Starting price</p>
                <p className="mt-1 font-display text-3xl tracking-tight md:text-4xl">
                  {formatPriceINR(project.startingPrice)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatPricePerSqFt(project.pricePerSqFt)} · market {formatPricePerSqFt(project.marketPricePerSqFt)}+
                </p>
              </div>
            </div>
            <Button asChild className="h-12 w-full rounded-sm text-base">
              <a
                href={whatsappLink(`Hi ${BRAND.name}, I'd like to schedule a viewing for ${project.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Home className="mr-2 h-4 w-4" />
                Schedule Viewing
              </a>
            </Button>
          </div>

          <Tabs defaultValue="details" className="w-full">
            <TabsList className="h-11 rounded-xl">
              <TabsTrigger value="details" className="rounded-lg">
                Details
              </TabsTrigger>
              <TabsTrigger value="location" className="rounded-lg">
                Location
              </TabsTrigger>
              <TabsTrigger value="analytics" className="rounded-lg">
                Analytics
              </TabsTrigger>
              <TabsTrigger value="features" className="rounded-lg">
                Features
              </TabsTrigger>
            </TabsList>
            <TabsContent value="details">
              <DetailsPanel detail={detail} />
            </TabsContent>
            <TabsContent value="location">
              <LocationPanel detail={detail} />
            </TabsContent>
            <TabsContent value="analytics">
              <AnalyticsPanel detail={detail} />
            </TabsContent>
            <TabsContent value="features">
              <FeaturesPanel detail={detail} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
