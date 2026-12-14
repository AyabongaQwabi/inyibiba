import { SiteShell } from "@/components/site-shell"
import { ContactContent } from "@/components/contact/contact-content"

export const metadata = {
  title: "Contact",
  description: "Get in touch with Inyibiba Yenkolo in the Eastern Cape by message, email, phone or WhatsApp.",
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <SiteShell>
      <ContactContent />
    </SiteShell>
  )
}
