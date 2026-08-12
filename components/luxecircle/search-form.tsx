"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { COUNTRIES } from "@/lib/countries-data"
import { useRouter, useSearchParams } from "next/navigation"
import { FormEvent } from "react"

export function SearchForm() {
  const router = useRouter()
  const params = useSearchParams()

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
      <Input name="search" placeholder="Search projects..." defaultValue={params.get("search") ?? ""} className="lg:col-span-2" />
      <select name="country" defaultValue={params.get("country") ?? "all"} className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
        <option value="all">All countries</option>
        {COUNTRIES.map((c) => (
          <option key={c.slug} value={c.slug}>{c.flag} {c.name}</option>
        ))}
      </select>
      <select name="location" defaultValue={params.get("location") ?? "all"} className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
        <option value="all">All locations</option>
        <option value="Siolim">Siolim, Goa</option>
        <option value="North Goa">North Goa</option>
        <option value="Chapora">Chapora Riverside</option>
      </select>
      <select name="type" defaultValue={params.get("type") ?? "all"} className="flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
        <option value="all">All types</option>
        <option value="Studio">Studio</option>
        <option value="1BHK">1BHK</option>
        <option value="Apartment">Apartment</option>
      </select>
      <Button type="submit" className="h-10">Search</Button>
    </form>
  )
}
