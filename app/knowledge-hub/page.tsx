import { SiteShell } from "@/components/site-shell"
import { KnowledgeHubContent } from "@/components/knowledge-hub/knowledge-hub-content"

export const metadata = {
  title: "Knowledge hub",
  description: "Teaching and preserving traditional knowledge: featured resources, elder interviews, clan histories, proverbs and stories.",
  alternates: { canonical: '/knowledge-hub' },
}

export default function KnowledgeHubPage() {
  return (
    <SiteShell>
      <KnowledgeHubContent />
    </SiteShell>
  )
}
