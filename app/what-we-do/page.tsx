import { SiteShell } from "@/components/site-shell"
import { WhatWeDoContent } from "@/components/what-we-do/what-we-do-content"

export const metadata = {
  title: "What we do",
  description: "Cultural heritage and faith, youth and social cohesion, and rural livelihoods: the programmes Inyibiba Yenkolo runs.",
  alternates: { canonical: '/what-we-do' },
}

export default function WhatWeDoPage() {
  return (
    <SiteShell>
      <WhatWeDoContent />
    </SiteShell>
  )
}
