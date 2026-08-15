import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BrandMark, OrnamentDivider } from "@/components/luxecircle/ornaments"

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <BrandMark className="mb-6 h-12 w-12 text-xl" />
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">404</p>
      <h1 className="font-display text-4xl tracking-tight">Page not found</h1>
      <OrnamentDivider className="mx-auto mt-6 max-w-[140px]" />
      <p className="mt-4 mb-8 max-w-md text-muted-foreground">This listing or page doesn&apos;t exist in our curated portfolio.</p>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/">Go Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/listings">View Listings</Link>
        </Button>
      </div>
    </div>
  )
}
