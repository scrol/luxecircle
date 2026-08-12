import { ListingsClient } from "@/components/luxecircle/listings-client"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "AI-Vetted Listings | LuxeCircle",
  description: "Curated Goa real estate investment opportunities with ROI-led intelligence.",
}

export default function ListingsPage() {
  return <ListingsClient />
}
