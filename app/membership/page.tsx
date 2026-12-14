import { SiteShell } from "@/components/site-shell"
import { MembershipContent } from "@/components/membership/membership-content"

export const metadata = {
  title: "Membership",
  description: "Join Inyibiba Yenkolo: ceremonies, learning, leadership and a community that values your heritage.",
  alternates: { canonical: '/membership' },
}

export default function MembershipPage() {
  return (
    <SiteShell>
      <MembershipContent />
    </SiteShell>
  )
}
