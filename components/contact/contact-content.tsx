"use client"

import { useState, type FormEvent } from "react"
import { Mail, Phone, MapPin, MessageCircle, Camera, Video, CheckCircle2 } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useI18n } from "@/lib/i18n/context"

export function ContactContent() {
  const { t } = useI18n()
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const data = new FormData(form)
    const name = (data.get("name") as string) || ""
    const email = (data.get("email") as string) || ""
    const subject = (data.get("subject") as string) || "Website enquiry"
    const message = (data.get("message") as string) || ""

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const mailto = `mailto:inyibibayenkolo@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto

    setSubmitted(true)
  }

  return (
    <>
      <PageHeader title={t("contact.title")} subtitle={t("contact.sub")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6">
          <Reveal>
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-6 md:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center gap-4 rounded-lg bg-secondary/10 p-8 text-center">
                    <CheckCircle2 className="size-12 text-secondary" />
                    <p className="leading-relaxed text-foreground/80">{t("contact.form.success")}</p>
                  </div>
                ) : (
                  <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-name">{t("contact.form.name")}</Label>
                      <Input id="c-name" name="name" required />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-email">{t("contact.form.email")}</Label>
                      <Input id="c-email" name="email" type="email" required />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-subject">{t("contact.form.subject")}</Label>
                      <Input id="c-subject" name="subject" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-message">{t("contact.form.message")}</Label>
                      <Textarea id="c-message" name="message" rows={5} required />
                    </div>
                    <Button type="submit" className="mt-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      {t("contact.form.submit")}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6">
            <div>
              <h2 className="font-heading text-2xl text-primary">{t("contact.details")}</h2>
              <ul className="mt-4 space-y-4 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span>Eastern Cape, South Africa</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-5 shrink-0 text-accent" />
                  <a href="mailto:inyibibayenkolo@gmail.com" className="hover:text-secondary">
                    inyibibayenkolo@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-5 shrink-0 text-accent" />
                  <a href="tel:+27603116777" className="hover:text-secondary">
                    +27 60 311 6777
                  </a>
                </li>
              </ul>
            </div>

            <Button
              nativeButton={false}
              render={
                <a href="https://wa.me/27603116777" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-5" />
                  {t("contact.whatsapp")}
                </a>
              }
              className="self-start bg-secondary text-secondary-foreground hover:bg-secondary/90"
            />

            <div className="flex gap-3">
              {[
                { icon: MessageCircle, label: "Facebook" },
                { icon: Camera, label: "Instagram" },
                { icon: Video, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full bg-muted text-primary transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>

            <div>
              <h3 className="font-heading text-xl text-primary">{t("contact.find")}</h3>
              <div className="mt-3 overflow-hidden rounded-xl border border-border shadow-sm">
                <iframe
                  title={t("contact.find")}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=26.0%2C-33.4%2C28.5%2C-31.5&layer=mapnik"
                  className="h-64 w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
