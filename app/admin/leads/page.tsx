"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

type Lead = {
  id: string
  name: string
  email: string
  phone: string
  interest: string
  message: string | null
  source: string
  status: string
  createdAt: string
}

const STATUSES = ["new", "contacted", "closed"] as const

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    try {
      const res = await fetch("/api/leads")
      if (!res.ok) throw new Error("Failed")
      const data = await res.json()
      setLeads(data.leads || [])
    } catch {
      toast.error("Could not load enquiries")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (!res.ok) {
      toast.error("Could not update status")
      return
    }
    const data = await res.json()
    setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)))
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Enquiries</h1>
        <p className="mt-2 text-muted-foreground">Contact form submissions from the public site.</p>
      </div>

      <div className="border border-border/80 bg-white">
        {leads.length === 0 ? (
          <p className="px-6 py-12 text-center text-muted-foreground">No enquiries yet.</p>
        ) : (
          <ul className="divide-y">
            {leads.map((lead) => (
              <li key={lead.id} className="space-y-3 px-6 py-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{lead.name}</p>
                    <p className="text-sm text-muted-foreground">
                      <a className="underline underline-offset-2" href={`mailto:${lead.email}`}>
                        {lead.email}
                      </a>
                      {" · "}
                      <a className="underline underline-offset-2" href={`tel:${lead.phone}`}>
                        {lead.phone}
                      </a>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={lead.status === "new" ? "default" : "secondary"}>{lead.status}</Badge>
                    <select
                      className="h-8 rounded-sm border border-input bg-background px-2 text-xs"
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <p className="text-sm">
                  <span className="text-muted-foreground">Interest: </span>
                  {lead.interest}
                </p>
                {lead.message && <p className="text-sm text-muted-foreground">{lead.message}</p>}
                <p className="text-xs text-muted-foreground">
                  {new Date(lead.createdAt).toLocaleString("en-IN")} · {lead.source}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Button variant="outline" className="rounded-sm" onClick={load}>
        Refresh
      </Button>
    </div>
  )
}
