"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ProjectListingDetail } from "@/lib/project-detail-data"
import { BRAND, formatPriceINR, formatPricePerSqFt, whatsappLink, type InvestmentProject } from "@/lib/luxecircle-data"
import { cn } from "@/lib/utils"
import {
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  Droplets,
  Gauge,
  Hammer,
  Home,
  Info,
  Landmark,
  Layers,
  MapPin,
  Mountain,
  Navigation,
  Percent,
  Shield,
  Sofa,
  Sparkles,
  Sun,
  Thermometer,
  TrendingUp,
  TreePine,
  Wind,
} from "lucide-react"
import Link from "next/link"

const TONE = {
  brass: {
    icon: "bg-[hsl(36,45%,92%)] text-[hsl(36,40%,32%)] ring-[hsl(36,35%,80%)]",
    soft: "from-[hsl(36,50%,97%)] to-white border-[hsl(36,30%,88%)]",
    chip: "bg-[hsl(36,40%,42%)] text-white",
  },
  sky: {
    icon: "bg-sky-100 text-sky-700 ring-sky-200",
    soft: "from-sky-50 to-white border-sky-100",
    chip: "bg-sky-600 text-white",
  },
  emerald: {
    icon: "bg-emerald-100 text-emerald-700 ring-emerald-200",
    soft: "from-emerald-50 to-white border-emerald-100",
    chip: "bg-emerald-600 text-white",
  },
  amber: {
    icon: "bg-amber-100 text-amber-700 ring-amber-200",
    soft: "from-amber-50 to-white border-amber-100",
    chip: "bg-amber-600 text-white",
  },
  indigo: {
    icon: "bg-indigo-100 text-indigo-700 ring-indigo-200",
    soft: "from-indigo-50 to-white border-indigo-100",
    chip: "bg-indigo-600 text-white",
  },
  rose: {
    icon: "bg-orange-100 text-orange-700 ring-orange-200",
    soft: "from-orange-50 to-white border-orange-100",
    chip: "bg-orange-600 text-white",
  },
  slate: {
    icon: "bg-slate-100 text-slate-700 ring-slate-200",
    soft: "from-slate-50 to-white border-slate-200",
    chip: "bg-slate-700 text-white",
  },
} as const

type Tone = keyof typeof TONE

function Panel({
  children,
  className,
  tone = "brass",
}: {
  children: React.ReactNode
  className?: string
  tone?: Tone
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 shadow-sm md:p-6",
        TONE[tone].soft,
        className,
      )}
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/50 blur-2xl" />
      <div className="relative">{children}</div>
    </div>
  )
}

function IconWell({
  icon: Icon,
  tone = "brass",
  size = "md",
}: {
  icon: React.ComponentType<{ className?: string }>
  tone?: Tone
  size?: "sm" | "md" | "lg"
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl ring-1 ring-inset",
        TONE[tone].icon,
        size === "sm" && "h-8 w-8",
        size === "md" && "h-10 w-10",
        size === "lg" && "h-12 w-12",
      )}
    >
      <Icon className={cn(size === "sm" && "h-4 w-4", size === "md" && "h-5 w-5", size === "lg" && "h-6 w-6")} />
    </span>
  )
}

function SectionTitle({
  icon,
  title,
  subtitle,
  tone = "brass",
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  subtitle?: string
  tone?: Tone
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <IconWell icon={icon} tone={tone} />
      <div>
        <h3 className="font-display text-xl tracking-tight">{title}</h3>
        {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
    </div>
  )
}

function MetricCard({
  label,
  value,
  note,
  icon,
  tone = "brass",
}: {
  label: string
  value: string
  note?: string
  icon: React.ComponentType<{ className?: string }>
  tone?: Tone
}) {
  return (
    <div className={cn("rounded-xl border bg-gradient-to-br p-4 shadow-sm", TONE[tone].soft)}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <IconWell icon={icon} tone={tone} size="sm" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
      </div>
      <p className="text-lg font-semibold leading-snug tracking-tight">{value}</p>
      {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
    </div>
  )
}

function SpecRow({
  area,
  material,
  brand,
  icon,
  tone,
}: {
  area: string
  material: string
  brand: string
  icon: React.ComponentType<{ className?: string }>
  tone: Tone
}) {
  return (
    <div className="group flex items-start gap-3 rounded-xl border border-border/70 bg-white/90 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <IconWell icon={icon} tone={tone} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold">{area}</p>
          <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", TONE[tone].chip)}>{brand}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">Material: {material}</p>
      </div>
    </div>
  )
}

const VIEW_TONES: Tone[] = ["sky", "emerald", "amber", "indigo"]
const VIEW_ICONS = [Navigation, Sun, TreePine, Mountain]

function DetailsPanel({ detail }: { detail: ProjectListingDetail }) {
  return (
    <div className="space-y-5">
      <Panel tone="brass">
        <SectionTitle icon={Building2} title="Construction Details" subtitle="Structure, materials, and build quality" tone="brass" />
        <div className="grid gap-3 sm:grid-cols-3">
          <MetricCard
            label="Structure"
            value={detail.construction.structureType}
            note={String(detail.construction.builtYear)}
            icon={Building2}
            tone="brass"
          />
          <MetricCard label="Material" value={detail.construction.primaryMaterial} icon={Layers} tone="slate" />
          <MetricCard
            label="Quality"
            value={detail.construction.qualityRating}
            note={detail.construction.qualityNote}
            icon={Sparkles}
            tone="emerald"
          />
        </div>
      </Panel>

      <Panel tone="amber">
        <SectionTitle icon={Info} title="Interior Specifications" subtitle="Flooring, woodwork, and fit-out brands" tone="amber" />
        <div className="space-y-5">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Layers className="h-4 w-4 text-amber-700" />
              <p className="text-sm font-semibold">Flooring Details</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {detail.interior.flooring.map((item, i) => (
                <SpecRow
                  key={item.area}
                  {...item}
                  icon={i === 0 ? Home : Sofa}
                  tone={i === 0 ? "amber" : "brass"}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Hammer className="h-4 w-4 text-amber-700" />
              <p className="text-sm font-semibold">Woodwork Details</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {detail.interior.woodwork.map((item, i) => (
                <SpecRow
                  key={item.area}
                  {...item}
                  icon={i === 0 ? Layers : Hammer}
                  tone={i === 0 ? "slate" : "indigo"}
                />
              ))}
            </div>
          </div>
          <Button asChild variant="outline" className="h-11 w-full gap-2 rounded-xl border-amber-200 bg-white/80 hover:bg-amber-50">
            <Link href="/contact">
              <Sofa className="h-4 w-4 text-amber-700" />
              Request furniture & fit-out list
            </Link>
          </Button>
        </div>
      </Panel>

      <Panel tone="sky">
        <SectionTitle icon={Thermometer} title="Environmental Factors" subtitle="Local climate and air context" tone="sky" />
        <div className="mb-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-orange-100 bg-gradient-to-br from-orange-50 to-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <IconWell icon={Thermometer} tone="rose" size="sm" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-700/70">Temp</span>
            </div>
            <p className="font-display text-3xl tracking-tight text-orange-950">{detail.environmental.temperature}</p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-gradient-to-br from-sky-50 to-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <IconWell icon={Droplets} tone="sky" size="sm" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700/70">Humidity</span>
            </div>
            <p className="font-display text-3xl tracking-tight text-sky-950">{detail.environmental.humidity}</p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between gap-2">
              <IconWell icon={Gauge} tone="emerald" size="sm" />
              <Badge className="rounded-full border-0 bg-emerald-600 text-white hover:bg-emerald-600">
                {detail.environmental.airQualityLabel}
              </Badge>
            </div>
            <p className="font-display text-3xl tracking-tight text-emerald-950">{detail.environmental.airQuality}</p>
            <Progress value={detail.environmental.airQuality} className="mt-3 h-2.5 [&>div]:bg-emerald-500" />
          </div>
        </div>
        <div className="grid gap-3 rounded-xl border border-sky-100 bg-white/80 p-4 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <IconWell icon={Wind} tone="sky" size="sm" />
            <div>
              <p className="font-semibold">Air Quality Index</p>
              <p className="text-sm text-muted-foreground">AQI: {detail.environmental.aqi}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <IconWell icon={Navigation} tone="indigo" size="sm" />
            <div>
              <p className="font-semibold">Wind Flow</p>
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
    <Panel tone="indigo">
      <SectionTitle icon={Compass} title="Location Details" subtitle="Coordinates, views, and nearby demand anchors" tone="indigo" />
      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-white/90 p-4 shadow-sm">
          <IconWell icon={MapPin} tone="indigo" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-700/70">Coordinates</p>
            <p className="mt-1 font-semibold">{detail.locationDetails.coordinates}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-white/90 p-4 shadow-sm">
          <IconWell icon={Mountain} tone="emerald" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700/70">Elevation</p>
            <p className="mt-1 font-semibold">{detail.locationDetails.elevation}</p>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Compass className="h-4 w-4 text-indigo-600" />
          Views by direction
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {detail.locationDetails.views.map((view, i) => {
            const tone = VIEW_TONES[i % VIEW_TONES.length]
            const Icon = VIEW_ICONS[i % VIEW_ICONS.length]
            return (
              <div key={view.direction} className={cn("rounded-xl border bg-gradient-to-br p-4 shadow-sm", TONE[tone].soft)}>
                <div className="mb-2 flex items-center gap-2">
                  <IconWell icon={Icon} tone={tone} size="sm" />
                  <p className="font-semibold">{view.direction}</p>
                </div>
                <p className="text-sm text-muted-foreground">{view.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div>
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <MapPin className="h-4 w-4 text-indigo-600" />
          Nearby Places
        </p>
        <div className="space-y-2">
          {detail.locationDetails.nearbyPlaces.map((place, i) => (
            <div
              key={place.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-white/90 px-4 py-3 shadow-sm transition hover:border-indigo-200"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  {i + 1}
                </span>
                <span className="text-sm font-medium">{place.name}</span>
              </div>
              <Badge className="rounded-full border-0 bg-indigo-600 text-white hover:bg-indigo-600">{place.distance}</Badge>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

function AnalyticsPanel({ detail }: { detail: ProjectListingDetail }) {
  return (
    <Panel tone="emerald">
      <SectionTitle icon={Landmark} title="Market Analysis" subtitle="Value, yield, and projection signals" tone="emerald" />
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <MetricCard label="Market value" value={detail.analytics.currentMarketValue} icon={Landmark} tone="emerald" />
        <MetricCard label="Scarcity / land" value={detail.analytics.landValue} icon={Mountain} tone="brass" />
        <MetricCard label="Rental yield" value={detail.analytics.rentalYield} icon={Percent} tone="sky" />
      </div>

      <div className="mb-5 rounded-xl border border-emerald-100 bg-white/90 p-4 shadow-sm">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold">
          <TrendingUp className="h-4 w-4 text-emerald-600" />
          Price Projections
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {detail.analytics.projections.map((proj, i) => (
            <div
              key={proj.period}
              className={cn(
                "rounded-xl border p-4",
                i === 0 && "border-sky-100 bg-sky-50/80",
                i === 1 && "border-emerald-100 bg-emerald-50/80",
                i === 2 && "border-amber-100 bg-amber-50/80",
              )}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{proj.period}</p>
              <p className="mt-2 text-base font-semibold leading-snug">{proj.value}</p>
              <div className="mt-3 flex items-center gap-1 text-xs font-medium text-emerald-700">
                <ArrowUpRight className="h-3.5 w-3.5" />
                Upside path
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-emerald-100 bg-white/90 p-4 shadow-sm">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold">
          <Gauge className="h-4 w-4 text-emerald-600" />
          Price History
        </p>
        <div className="space-y-2">
          {detail.analytics.priceHistory.map((entry) => (
            <div
              key={`${entry.date}-${entry.price}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-gradient-to-r from-emerald-50/50 to-white px-4 py-3"
            >
              <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
                <span className="w-28 text-sm font-medium text-muted-foreground">{entry.date}</span>
                <span className="font-semibold">{entry.price}</span>
              </div>
              {entry.change && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  <TrendingUp className="h-3.5 w-3.5" />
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
      <Panel tone="slate">
        <SectionTitle icon={Shield} title="Security Features" subtitle="Access control and monitoring stack" tone="slate" />
        <div className="grid gap-3 sm:grid-cols-2">
          {detail.features.security.map((item) => (
            <div key={item.title} className="rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm">
              <div className="mb-2 flex items-center gap-3">
                <IconWell icon={Shield} tone="slate" size="sm" />
                <p className="font-semibold">{item.title}</p>
              </div>
              <p className="mb-3 text-sm text-muted-foreground">Provider: {item.provider}</p>
              <div className="flex flex-wrap gap-2">
                {item.features.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-200">
                    <Check className="h-3 w-3" />
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel tone="amber">
        <SectionTitle icon={Sun} title="Vastu Analysis" subtitle="Directional alignment scorecard" tone="amber" />
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold">Vastu Score</p>
          <span className="rounded-full bg-amber-600 px-3 py-1 text-sm font-bold text-white">
            {detail.features.vastu.score}/100
          </span>
        </div>
        <Progress value={detail.features.vastu.score} className="mb-5 h-3 [&>div]:bg-amber-500" />
        <div className="grid gap-3 sm:grid-cols-3">
          {detail.features.vastu.rooms.map((room, i) => {
            const tone: Tone = room.status.toLowerCase() === "ideal" ? "emerald" : "amber"
            return (
              <div key={room.name} className={cn("rounded-xl border bg-gradient-to-br p-4 shadow-sm", TONE[tone].soft)}>
                <div className="mb-2 flex items-start justify-between gap-2">
                  <p className="font-semibold">{room.name}</p>
                  <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", TONE[tone].chip)}>{room.status}</span>
                </div>
                <p className="text-sm text-muted-foreground">Direction: {room.direction}</p>
                <div className="mt-3 flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <Compass className="h-3.5 w-3.5" />
                  Zone {i + 1}
                </div>
              </div>
            )
          })}
        </div>
      </Panel>

      <Panel tone="brass">
        <SectionTitle icon={Sparkles} title="Unique Features" subtitle="Differentiators that support yield and lifestyle" tone="brass" />
        <div className="mb-5 flex flex-wrap gap-2">
          {detail.features.uniqueFeatures.map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(36,40%,42%)] px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
            >
              <Sparkles className="h-3 w-3" />
              {f}
            </span>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {detail.features.specialFeatures.map((f, i) => (
            <div
              key={f.title}
              className={cn(
                "rounded-xl border bg-gradient-to-br p-4 shadow-sm",
                i % 2 === 0 ? TONE.sky.soft : TONE.emerald.soft,
              )}
            >
              <div className="mb-2 flex items-center gap-2">
                <IconWell icon={i % 2 === 0 ? Home : TreePine} tone={i % 2 === 0 ? "sky" : "emerald"} size="sm" />
                <p className="font-semibold">{f.title}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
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
    <section className="relative overflow-hidden border-b section-pad">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(36_40%_94%)_0%,_transparent_55%),radial-gradient(ellipse_at_bottom_right,_hsl(210_40%_94%)_0%,_transparent_45%)]" />
      <div className="container relative px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">Listing intelligence</p>
          <h2 className="display-title mt-3">Details · Location · Analytics · Features</h2>
          <p className="prose-muted mt-4">
            Color-coded diligence modules so investors can scan specs, place, maths, and features in seconds.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-5">
          <div className="overflow-hidden rounded-2xl border border-[hsl(36,30%,82%)] bg-gradient-to-br from-[hsl(36,45%,96%)] via-white to-sky-50 p-5 shadow-md md:p-6">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[hsl(36,35%,38%)]">Starting price</p>
                <p className="mt-1 font-display text-4xl tracking-tight md:text-5xl">{formatPriceINR(project.startingPrice)}</p>
                <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-sm text-muted-foreground ring-1 ring-border">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                  {formatPricePerSqFt(project.pricePerSqFt)} · market {formatPricePerSqFt(project.marketPricePerSqFt)}+
                </p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[hsl(36,40%,42%)] text-white shadow-lg">
                <Home className="h-6 w-6" />
              </div>
            </div>
            <Button asChild className="h-12 w-full rounded-xl text-base shadow-md">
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
            <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-2xl bg-slate-100/90 p-1.5 sm:grid-cols-4">
              <TabsTrigger value="details" className="gap-1.5 rounded-xl py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Building2 className="h-4 w-4 text-amber-700" />
                Details
              </TabsTrigger>
              <TabsTrigger value="location" className="gap-1.5 rounded-xl py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Compass className="h-4 w-4 text-indigo-600" />
                Location
              </TabsTrigger>
              <TabsTrigger value="analytics" className="gap-1.5 rounded-xl py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="features" className="gap-1.5 rounded-xl py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Sparkles className="h-4 w-4 text-[hsl(36,40%,42%)]" />
                Features
              </TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="mt-5">
              <DetailsPanel detail={detail} />
            </TabsContent>
            <TabsContent value="location" className="mt-5">
              <LocationPanel detail={detail} />
            </TabsContent>
            <TabsContent value="analytics" className="mt-5">
              <AnalyticsPanel detail={detail} />
            </TabsContent>
            <TabsContent value="features" className="mt-5">
              <FeaturesPanel detail={detail} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
