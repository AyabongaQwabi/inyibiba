import { SiteShell } from "@/components/site-shell"
import { DonateContent } from "@/components/donate/donate-content"

export const metadata = {
  title: "Donate",
  description: "Support Inyibiba Yenkolo with a one-time or monthly gift, or sponsor a community programme.",
  alternates: { canonical: '/donate' },
}

export default function DonatePage() {
  return (
    <SiteShell>
      <DonateContent />
    </SiteShell>
  )
}
