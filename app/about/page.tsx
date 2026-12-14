import { SiteShell } from "@/components/site-shell"
import { AboutContent } from "@/components/about/about-content"

export const metadata = {
  title: "About us",
  description: "Inyibiba is a rural cultural initiative grounded in ancestral faith, living heritage and community development. Read our vision and goals.",
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <SiteShell>
      <AboutContent />
    </SiteShell>
  )
}
