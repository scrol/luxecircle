import { PropertyDetailView } from "@/components/property/property-detail-view"
import { getPropertyById, PROPERTIES } from "@/lib/property-data"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: p.id }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id)
  if (!property) return { title: "Property Not Found | LuxeCircle" }
  return {
    title: `${property.title} | LuxeCircle`,
    description: property.description,
  }
}

export default function PropertyPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id)
  if (!property) notFound()
  return <PropertyDetailView property={property} />
}
