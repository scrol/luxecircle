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
    const fd = new FormData(e.currentTarget)
    const msg = `Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\nPhone: ${fd.get("phone")}\nInterest: ${fd.get("interest")}\nMessage: ${fd.get("message") || "N/A"}`
    await new Promise((r) => setTimeout(r, 800))
    window.open(whatsappLink(`Hi ${BRAND.name}, investor enquiry:\n${msg}`), "_blank")
    toast.success("Redirecting to WhatsApp with your enquiry.")
    setLoading(false)
    e.currentTarget.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div><Label htmlFor="name">Name</Label><Input id="name" name="name" required placeholder="Your name" /></div>
      <div><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required placeholder="you@email.com" /></div>
      <div><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" type="tel" required placeholder="+91 98765 43210" /></div>
      <div><Label htmlFor="interest">Interested In</Label>
        <select id="interest" name="interest" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
          <option value="">Select...</option>
          <option value="investment-deck">Request Investment Deck</option>
          <option value="roi">Get ROI Estimate</option>
          <option value="site-visit">Book Site Visit</option>
          <option value="chapora">LuxeCircle - Chapora River</option>
          <option value="studio">Studio Apartment</option>
          <option value="1bhk">1BHK Apartment</option>
          <option value="advisor">Speak to Advisor</option>
        </select>
      </div>
      <div><Label htmlFor="message">Message (optional)</Label><Textarea id="message" name="message" placeholder="Tell us about your investment goals..." /></div>
      <Button type="submit" className="w-full" disabled={loading}>{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{loading ? "Sending..." : "Submit Investor Enquiry"}</Button>
    </form>
  )
}
