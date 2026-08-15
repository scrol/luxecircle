import { listProjects } from "@/lib/server/projects"
import { formatPriceINR } from "@/lib/luxecircle-data"
import { prisma } from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const dynamic = "force-dynamic"

export default async function AdminDashboardPage() {
  const [projects, leadCount, newLeadCount] = await Promise.all([
    listProjects({ includeUnpublished: true }),
    prisma.lead.count().catch(() => 0),
    prisma.lead.count({ where: { status: "new" } }).catch(() => 0),
  ])

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Manage published investment projects across India and Sri Lanka.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        <Link href="/admin/leads" className="border border-border/80 bg-white p-6 transition-colors hover:border-primary/40">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Enquiries</p>
          <p className="mt-2 font-display text-4xl">{leadCount}</p>
          <p className="mt-1 text-xs text-muted-foreground">{newLeadCount} new</p>
        </Link>
      </div>

      <div className="flex gap-3">
        <Button asChild className="rounded-sm">
          <Link href="/admin/projects/new">Add project</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-sm">
          <Link href="/admin/projects">All projects</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-sm">
          <Link href="/admin/leads">Enquiries</Link>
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
          {projects.length === 0 && (
            <li className="px-6 py-10 text-center text-sm text-muted-foreground">No projects yet.</li>
          )}
        </ul>
      </div>
    </div>
  )
}
