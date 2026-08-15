"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { BRAND, whatsappLink } from "@/lib/luxecircle-data"
import { Loader2 } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

export function ContactForm() {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const fd = new FormData(form)
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      interest: String(fd.get("interest") || ""),
      message: String(fd.get("message") || "") || null,
      company_website: String(fd.get("company_website") || ""),
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (res.status === 429) {
        toast.error(data.error || "Too many enquiries. Please try again shortly.")
        return
      }
      if (!res.ok) throw new Error(data.error || "Failed")

      toast.success("Enquiry received. Opening WhatsApp to continue the conversation.")
      const msg = `Hi ${BRAND.name}, investor enquiry:\nName: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nInterest: ${payload.interest}\nMessage: ${payload.message || "N/A"}`
      window.open(whatsappLink(msg), "_blank", "noopener,noreferrer")
      form.reset()
    } catch {
      toast.error("Could not submit online. Opening WhatsApp instead.")
      const msg = `Hi ${BRAND.name}, investor enquiry from ${payload.name} (${payload.email}, ${payload.phone}) — ${payload.interest}`
      window.open(whatsappLink(msg), "_blank", "noopener,noreferrer")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-4" noValidate>
      <div className="absolute left-[-10000px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required autoComplete="name" placeholder="Your name" className="rounded-sm" />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="rounded-sm" />
      </div>
      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" className="rounded-sm" />
      </div>
      <div>
        <Label htmlFor="interest">Interested in</Label>
        <select
          id="interest"
          name="interest"
          required
          className="flex h-10 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm"
          defaultValue=""
        >
          <option value="" disabled>
            Select…
          </option>
          <option value="investment-deck">Request investment deck</option>
          <option value="roi">Get ROI estimate</option>
          <option value="site-visit">Book site visit</option>
          <option value="chapora">Chapora Riverside</option>
          <option value="india-goa">India · Goa</option>
          <option value="sri-lanka">Sri Lanka</option>
          <option value="advisor">Speak to an advisor</option>
        </select>
      </div>
      <div>
        <Label htmlFor="message">Message (optional)</Label>
        <Textarea id="message" name="message" placeholder="Timeline, budget, or preference…" className="rounded-sm" />
      </div>
      <Button type="submit" className="w-full rounded-sm" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {loading ? "Sending…" : "Submit enquiry"}
      </Button>
      <p className="text-xs text-muted-foreground">
        By submitting, you agree to our{" "}
        <a href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </a>
        . We store your enquiry securely and may follow up by email or WhatsApp.
      </p>
    </form>
  )
}
