import { Button } from "@/components/ui/button"
import { COUNTRIES } from "@/lib/countries-data"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function CountrySelector() {
  return (
    <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
      {COUNTRIES.map((country) => (
        <Link
          key={country.slug}
          href={`/${country.slug}`}
          className="group relative block min-h-[320px] overflow-hidden md:min-h-[420px]"
        >
          <Image
            src={country.heroImage}
            alt={country.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
            <p className="font-display text-4xl tracking-tight md:text-5xl">{country.name}</p>
            <p className="mt-2 max-w-sm text-sm text-white/75 md:text-base">{country.tagline}</p>
            <span className="mt-6 inline-flex items-center text-sm tracking-wide text-white/90">
              Explore <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
