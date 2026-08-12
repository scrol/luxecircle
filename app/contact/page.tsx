import { ContactForm } from "@/components/contact-form"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { Card, CardContent } from "@/components/ui/card"
import { BRAND } from "@/lib/luxecircle-data"
import { Mail, MessageCircle } from "lucide-react"

export const metadata = { title: `Contact | ${BRAND.name}` }

export default function ContactPage() {
  return (
    <div className="py-12 md:py-20">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h1 className="text-3xl font-bold sm:text-4xl">Contact LuxeCircle</h1>
          <p className="mt-4 text-muted-foreground">Request full investment analysis, book a site visit, or speak with a LuxeCircle advisor.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
          <Card><CardContent className="p-6"><ContactForm /></CardContent></Card>
          <div className="space-y-6">
            <Card><CardContent className="p-6"><MessageCircle className="w-8 h-8 text-primary mb-4" /><h2 className="font-semibold mb-2">WhatsApp Investor Desk</h2><InvestorCtaGroup theme="light" /></CardContent></Card>
            <Card><CardContent className="p-6 flex gap-4"><Mail className="w-8 h-8 text-primary shrink-0" /><div><h2 className="font-semibold">Email</h2><a href={`mailto:${BRAND.email}`} className="text-sm text-primary">{BRAND.email}</a></div></CardContent></Card>
          </div>
        </div>
      </div>
    </div>
  )
}
