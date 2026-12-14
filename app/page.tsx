import { SiteShell } from "@/components/site-shell"
import { Hero } from "@/components/home/hero"
import { Symbolism } from "@/components/home/symbolism"
import { Pillars } from "@/components/home/pillars"
import { StatsCta } from "@/components/home/stats-cta"

export const metadata = { alternates: { canonical: '/' } }

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <Symbolism />
      <Pillars />
      <StatsCta />
    </SiteShell>
  )
}
