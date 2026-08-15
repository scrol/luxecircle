import { BRAND } from "@/lib/luxecircle-data"
import { IconWell, OrnamentDivider } from "@/components/luxecircle/ornaments"
import { ScrollText } from "lucide-react"

export const metadata = { title: "Terms of Use" }

export default function TermsPage() {
  return (
    <div className="section-pad">
      <div className="container max-w-3xl px-4">
        <IconWell icon={ScrollText} tone="indigo" />
        <p className="eyebrow mt-5">Legal</p>
        <h1 className="display-title mt-3">Terms of Use</h1>
        <OrnamentDivider className="mt-6 max-w-[140px]" />
        <div className="prose-muted mt-8 space-y-6 !text-base">
          <p>
            Content on {BRAND.name} is for informational purposes. Pricing, yields, timelines, and AI-assisted assessments are indicative estimates — not guarantees, offers, or financial advice.
          </p>
          <p>
            Always conduct independent legal, financial, and technical diligence before committing capital. Project availability and terms can change without notice.
          </p>
          <p>
            Unauthorised access to admin systems is prohibited. By using this site you agree to these terms. Questions: {BRAND.email}.
          </p>
        </div>
      </div>
    </div>
  )
}
