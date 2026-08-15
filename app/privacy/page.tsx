import { BRAND } from "@/lib/luxecircle-data"
import { IconWell, OrnamentDivider } from "@/components/luxecircle/ornaments"
import { Shield } from "lucide-react"

export const metadata = { title: "Privacy Policy" }

export default function PrivacyPage() {
  return (
    <div className="section-pad">
      <div className="container max-w-3xl px-4">
        <IconWell icon={Shield} tone="slate" />
        <p className="eyebrow mt-5">Legal</p>
        <h1 className="display-title mt-3">Privacy Policy</h1>
        <OrnamentDivider className="mt-6 max-w-[140px]" />
        <div className="prose-muted mt-8 space-y-6 !text-base">
          <p>
            {BRAND.name} (“we”) collects enquiry information you submit through luxecircle.in — typically name, email, phone, interest, and optional message — to respond to investment and lifestyle enquiries.
          </p>
          <p>
            Data is stored in our application database and may be transmitted to email or WhatsApp channels you initiate. We do not sell personal data. Access to admin systems is restricted to authorised operators.
          </p>
          <p>
            You may request access, correction, or deletion of your enquiry data by emailing {BRAND.email}. This policy may be updated as our platform matures; effective August 2026.
          </p>
        </div>
      </div>
    </div>
  )
}
