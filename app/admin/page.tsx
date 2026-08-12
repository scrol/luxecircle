import { listProjects } from "@/lib/server/projects"
import { formatPriceINR } from "@/lib/luxecircle-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function AdminDashboardPage() {
  const projects = await listProjects({ includeUnpublished: true })

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Manage published investment projects across India and Sri Lanka.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-border/80 bg-white p-6">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Projects</p>
          <p className="mt-2 font-display text-4xl">{projects.length}</p>
        </div>
        <div className="border border-border/80 bg-white p-6">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">India</p>
          <p className="mt-2 font-display text-4xl">{projects.filter((p) => p.country === "india").length}</p>
        </div>
        <div className="border border-border/80 bg-white p-6">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Sri Lanka</p>
          <p className="mt-2 font-display text-4xl">{projects.filter((p) => p.country === "sri-lanka").length}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Button asChild className="rounded-sm">
          <Link href="/admin/projects/new">Add project</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-sm">
          <Link href="/admin/projects">All projects</Link>
        </Button>
      </div>

      <div className="border border-border/80 bg-white">
        <div className="border-b px-6 py-4">
          <h2 className="font-medium">Recent projects</h2>
        </div>
        <ul className="divide-y">
          {projects.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-muted-foreground">
                  {p.location} · from {formatPriceINR(p.startingPrice)}
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="rounded-sm">
                <Link href={`/admin/projects/edit/${p.id}`}>Edit</Link>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
