"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { ProjectFormValues } from "@/lib/project-form"

type Props = {
  values: ProjectFormValues
  onChange: (values: ProjectFormValues) => void
  onSubmit: () => void
  submitting?: boolean
  submitLabel?: string
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  )
}

function set<K extends keyof ProjectFormValues>(
  values: ProjectFormValues,
  onChange: Props["onChange"],
  key: K,
  value: ProjectFormValues[K],
) {
  onChange({ ...values, [key]: value })
}

export function ProjectForm({ values, onChange, onSubmit, submitting, submitLabel = "Save Project" }: Props) {
  return (
    <form
      className="space-y-8"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Basic Info</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Project Name">
            <Input value={values.name} onChange={(e) => set(values, onChange, "name", e.target.value)} required />
          </Field>
          <Field label="Slug (URL)">
            <Input value={values.slug} onChange={(e) => set(values, onChange, "slug", e.target.value)} placeholder="chapora-river" required />
          </Field>
          <Field label="Former Name">
            <Input value={values.formerName} onChange={(e) => set(values, onChange, "formerName", e.target.value)} />
          </Field>
          <Field label="Country">
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={values.country}
              onChange={(e) => set(values, onChange, "country", e.target.value as ProjectFormValues["country"])}
            >
              <option value="india">India</option>
              <option value="sri-lanka">Sri Lanka</option>
            </select>
          </Field>
          <Field label="Region">
            <Input value={values.region} onChange={(e) => set(values, onChange, "region", e.target.value)} required />
          </Field>
          <Field label="Market / Micro-location">
            <Input value={values.market} onChange={(e) => set(values, onChange, "market", e.target.value)} required />
          </Field>
          <Field label="Location Label">
            <Input value={values.location} onChange={(e) => set(values, onChange, "location", e.target.value)} required />
          </Field>
          <Field label="Positioning">
            <Input value={values.positioning} onChange={(e) => set(values, onChange, "positioning", e.target.value)} required />
          </Field>
          <Field label="View Type">
            <Input value={values.viewType} onChange={(e) => set(values, onChange, "viewType", e.target.value)} />
          </Field>
          <Field label="Product Types (comma-separated)">
            <Input value={values.productTypes} onChange={(e) => set(values, onChange, "productTypes", e.target.value)} />
          </Field>
        </div>
        <Field label="Tagline">
          <Input value={values.tagline} onChange={(e) => set(values, onChange, "tagline", e.target.value)} required />
        </Field>
        <Field label="Description">
          <Textarea rows={4} value={values.description} onChange={(e) => set(values, onChange, "description", e.target.value)} required />
        </Field>
        <Field label="Hero Image URL">
          <Input value={values.heroImage} onChange={(e) => set(values, onChange, "heroImage", e.target.value)} required />
        </Field>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Pricing & Timeline</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Field label="Starting Price (INR)">
            <Input type="number" value={values.startingPrice} onChange={(e) => set(values, onChange, "startingPrice", e.target.value)} required />
          </Field>
          <Field label="Price / Sq Ft">
            <Input type="number" value={values.pricePerSqFt} onChange={(e) => set(values, onChange, "pricePerSqFt", e.target.value)} required />
          </Field>
          <Field label="Market Price / Sq Ft">
            <Input type="number" value={values.marketPricePerSqFt} onChange={(e) => set(values, onChange, "marketPricePerSqFt", e.target.value)} required />
          </Field>
          <Field label="Completion Timeline">
            <Input value={values.completionTimeline} onChange={(e) => set(values, onChange, "completionTimeline", e.target.value)} required />
          </Field>
          <Field label="Est. Rental Yield">
            <Input value={values.estimatedRentalYield} onChange={(e) => set(values, onChange, "estimatedRentalYield", e.target.value)} required />
          </Field>
          <Field label="Amenity Score">
            <Input type="number" min={0} max={100} value={values.amenityScore} onChange={(e) => set(values, onChange, "amenityScore", e.target.value)} required />
          </Field>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Status & Scoring</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Field label="AI Vetting Status">
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={values.aiVettingStatus}
              onChange={(e) => set(values, onChange, "aiVettingStatus", e.target.value as ProjectFormValues["aiVettingStatus"])}
            >
              <option value="Vetted">Vetted</option>
              <option value="Under Review">Under Review</option>
              <option value="Flagged">Flagged</option>
            </select>
          </Field>
          <Field label="Rental Potential">
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={values.rentalPotential}
              onChange={(e) => set(values, onChange, "rentalPotential", e.target.value as ProjectFormValues["rentalPotential"])}
            >
              <option value="High">High</option>
              <option value="Moderate">Moderate</option>
              <option value="Emerging">Emerging</option>
            </select>
          </Field>
          <Field label="Resale Potential">
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={values.resalePotential}
              onChange={(e) => set(values, onChange, "resalePotential", e.target.value as ProjectFormValues["resalePotential"])}
            >
              <option value="Strong">Strong</option>
              <option value="Stable">Stable</option>
              <option value="Early-Stage">Early-Stage</option>
            </select>
          </Field>
          <Field label="Location Growth Score">
            <Input value={values.locationGrowthScore} onChange={(e) => set(values, onChange, "locationGrowthScore", e.target.value)} />
          </Field>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Highlights & Narratives</h2>
        <p className="text-xs text-muted-foreground">Use one item per line for multi-line fields.</p>
        <Field label="Key Highlights">
          <Textarea rows={6} value={values.keyHighlights} onChange={(e) => set(values, onChange, "keyHighlights", e.target.value)} />
        </Field>
        <Field label="Why This Project">
          <Textarea rows={5} value={values.whyThisProject} onChange={(e) => set(values, onChange, "whyThisProject", e.target.value)} />
        </Field>
        <Field label="Location Intelligence">
          <Textarea rows={4} value={values.locationIntelligence} onChange={(e) => set(values, onChange, "locationIntelligence", e.target.value)} />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Amenity Level">
            <Input value={values.amenityLevel} onChange={(e) => set(values, onChange, "amenityLevel", e.target.value)} />
          </Field>
          <Field label="Buyer Types (comma-separated)">
            <Input value={values.buyerTypes} onChange={(e) => set(values, onChange, "buyerTypes", e.target.value)} />
          </Field>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">AI Analysis</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Market Comparison">
            <Input value={values.marketComparison} onChange={(e) => set(values, onChange, "marketComparison", e.target.value)} />
          </Field>
          <Field label="Rental Yield Estimate">
            <Input value={values.rentalYieldEstimate} onChange={(e) => set(values, onChange, "rentalYieldEstimate", e.target.value)} />
          </Field>
          <Field label="Location Score">
            <Input type="number" min={0} max={100} value={values.locationScore} onChange={(e) => set(values, onChange, "locationScore", e.target.value)} />
          </Field>
          <Field label="Pricing Benchmark">
            <Input value={values.pricingBenchmark} onChange={(e) => set(values, onChange, "pricingBenchmark", e.target.value)} />
          </Field>
          <Field label="ROI Potential">
            <Input value={values.roiPotential} onChange={(e) => set(values, onChange, "roiPotential", e.target.value)} />
          </Field>
          <Field label="Irregularity Check">
            <Input value={values.irregularityCheck} onChange={(e) => set(values, onChange, "irregularityCheck", e.target.value)} />
          </Field>
        </div>
        <Field label="Risk Flags (one per line)">
          <Textarea rows={3} value={values.riskFlags} onChange={(e) => set(values, onChange, "riskFlags", e.target.value)} />
        </Field>
      </section>

      <div className="flex gap-3">
        <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : submitLabel}</Button>
      </div>
    </form>
  )
}
