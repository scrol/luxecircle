import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-primary mb-2">404</p>
      <h1 className="text-3xl font-bold mb-2">Page not found</h1>
      <p className="text-muted-foreground mb-6">This listing or page doesn&apos;t exist in our curated portfolio.</p>
      <div className="flex gap-3">
        <Button asChild><Link href="/">Go Home</Link></Button>
        <Button asChild variant="outline"><Link href="/listings">View Listings</Link></Button>
      </div>
    </div>
  )
}
