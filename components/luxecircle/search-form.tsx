"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { COUNTRIES } from "@/lib/countries-data"
import { Globe2, MapPin, Search, Shapes } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { FormEvent } from "react"

const FALLBACK_LOCATIONS = ["Siolim", "North Goa", "Chapora"]
const FALLBACK_TYPES = ["Studio", "1BHK", "Apartment"]

export function SearchForm({
  locations = FALLBACK_LOCATIONS,
  types = FALLBACK_TYPES,
}: {
  locations?: string[]
  types?: string[]
}) {
  const router = useRouter()
  const params = useSearchParams()
  const locOptions = locations.length ? locations : FALLBACK_LOCATIONS
  const typeOptions = types.length ? types : FALLBACK_TYPES

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const q = new URLSearchParams()
    const keys = ["search", "country", "location", "type"] as const
    keys.forEach((k) => {
      const v = String(fd.get(k) || "").trim()
      if (v && v !== "all") q.set(k, v)
    })
    router.push(`/listings${q.toString() ? `?${q}` : ""}`)
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      <div className="relative lg:col-span-2">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input name="search" placeholder="Search projects..." defaultValue={params.get("search") ?? ""} className="pl-9" />
      </div>
      <label className="relative">
        <Globe2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <select name="country" defaultValue={params.get("country") ?? "all"} className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm">
          <option value="all">All countries</option>
          {COUNTRIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.flag} {c.name}
            </option>
          ))}
        </select>
      </label>
      <label className="relative">
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <select name="location" defaultValue={params.get("location") ?? "all"} className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm">
          <option value="all">All locations</option>
          {locOptions.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </label>
      <label className="relative">
        <Shapes className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <select name="type" defaultValue={params.get("type") ?? "all"} className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm">
          <option value="all">All types</option>
          {typeOptions.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <Button type="submit" className="h-10">
        <Search className="mr-2 h-4 w-4" />
        Search
      </Button>
    </form>
  )
}
