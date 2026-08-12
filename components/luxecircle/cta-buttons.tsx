"use client"

import { Button } from "@/components/ui/button"
import { BRAND, whatsappLink } from "@/lib/luxecircle-data"
import Link from "next/link"

export function HeroCtas() {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
      <Button asChild size="lg" className="rounded-sm px-7">
        <Link href="/listings">Explore listings</Link>
      </Button>
      <Button asChild size="lg" variant="outline" className="rounded-sm border-white/35 bg-white/5 px-7 text-white hover:bg-white/12 hover:text-white">
        <Link href="/projects/chapora-river">View Chapora Riverside</Link>
      </Button>
    </div>
  )
}

export function WhatsAppCta({ message, label = "Continue on WhatsApp" }: { message: string; label?: string }) {
  return (
    <Button asChild variant="outline" className="rounded-sm">
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    </Button>
  )
}

export function ContactCtas() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild className="rounded-sm">
        <Link href="/contact">Speak with {BRAND.name}</Link>
      </Button>
      <WhatsAppCta message={`Hi ${BRAND.name}, I'd like to speak with an advisor.`} />
    </div>
  )
}

export function InvestorCtaGroup({
  projectName,
  theme = "light",
}: {
  projectName?: string
  theme?: "light" | "dark"
}) {
  const label = projectName || BRAND.name
  const outline =
    theme === "dark"
      ? "rounded-sm border-white/30 bg-transparent text-white hover:bg-white/10"
      : "rounded-sm"

  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild className="rounded-sm">
        <Link href="/contact">Request deck</Link>
      </Button>
      <Button asChild variant="outline" className={outline}>
        <a
          href={whatsappLink(`Hi ${BRAND.name}, I'd like an ROI estimate for ${label}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          ROI estimate
        </a>
      </Button>
      <Button asChild variant="outline" className={outline}>
        <a
          href={whatsappLink(`Hi ${BRAND.name}, I'd like to book a site visit for ${label}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Site visit
        </a>
      </Button>
    </div>
  )
}

