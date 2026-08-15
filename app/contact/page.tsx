import { ContactForm } from "@/components/contact-form"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { IconWell, OrnamentDivider } from "@/components/luxecircle/ornaments"
import { BRAND } from "@/lib/luxecircle-data"
import { Mail, MessageCircle, Phone } from "lucide-react"

export const metadata = {
  title: "Contact",
  description: `Speak with the ${BRAND.name} investor desk.`,
}

export default function ContactPage() {
  return (
    <div className="section-pad">
      <div className="container px-4">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="eyebrow">Investor desk</p>
            <h1 className="display-title mt-3">Contact {BRAND.name}</h1>
            <OrnamentDivider className="mt-6 max-w-[140px]" />
            <p className="prose-muted mt-4">
              Request a deck, ROI view, or site visit. Prefer WhatsApp? Use the shortcuts below after submitting the form.
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <IconWell icon={Mail} tone="sky" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a className="text-sm text-muted-foreground underline underline-offset-2" href={`mailto:${BRAND.email}`}>
                    {BRAND.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <IconWell icon={MessageCircle} tone="emerald" />
                <div>
                  <p className="text-sm font-medium">WhatsApp</p>
                  <p className="text-sm text-muted-foreground">Continue the conversation after you submit.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <IconWell icon={Phone} tone="amber" />
                <div>
                  <p className="text-sm font-medium">Desk hours</p>
                  <p className="text-sm text-muted-foreground">We typically respond within one business day.</p>
                </div>
              </li>
            </ul>
            <div className="mt-8">
              <InvestorCtaGroup theme="light" />
            </div>
          </div>
          <div className="luxe-panel p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
