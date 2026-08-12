import { ContactForm } from "@/components/contact-form"
import { InvestorCtaGroup } from "@/components/luxecircle/cta-buttons"
import { BRAND } from "@/lib/luxecircle-data"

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
            <p className="prose-muted mt-4">
              Request a deck, ROI view, or site visit. Prefer WhatsApp? Use the shortcuts below after submitting the form.
            </p>
            <div className="mt-8">
              <InvestorCtaGroup theme="light" />
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Email{" "}
              <a className="underline underline-offset-2" href={`mailto:${BRAND.email}`}>
                {BRAND.email}
              </a>
            </p>
          </div>
          <div className="border border-border/80 bg-white/80 p-6 backdrop-blur md:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
