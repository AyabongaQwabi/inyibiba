"use client"

import { useState, type FormEvent } from "react"
import { HandHeart, Users, GraduationCap, HeartHandshake, UsersRound, BookMarked, CheckCircle2 } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useI18n } from "@/lib/i18n/context"

type LocalizedText = { en: string; xh: string }

const benefits: LocalizedText[] = [
  { en: "Take part in ceremonies and cultural gatherings", xh: "Thatha inxaxheba kwimisitho neendibano zenkcubeko" },
  { en: "Access learning, mentorship, and workshops", xh: "Fikelela kwimfundo, ukucetyiswa, neendawo zokufunda" },
  { en: "Help shape community programmes", xh: "Nceda ekwakheni iinkqubo zoluntu" },
  { en: "Connect with elders and youth", xh: "Qhagamshelana nabadala nolutsha" },
  { en: "Support rural livelihoods and trade", xh: "Xhasa ukuziphilisa norhwebo lwasemaphandleni" },
]

const types: { icon: typeof Users; label: LocalizedText }[] = [
  { icon: Users, label: { en: "Community Member", xh: "Ilungu Loluntu" } },
  { icon: GraduationCap, label: { en: "Youth Member", xh: "Ilungu Lolutsha" } },
  { icon: HeartHandshake, label: { en: "Volunteer", xh: "Ivolontiya" } },
  { icon: UsersRound, label: { en: "Committee Member", xh: "Ilungu Lekomiti" } },
  { icon: BookMarked, label: { en: "Cultural Advisor", xh: "Umcebisi Wenkcubeko" } },
]

export function MembershipContent() {
  const { t, locale } = useI18n()
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const data = new FormData(form)
    const name = (data.get("name") as string) || ""
    const email = (data.get("email") as string) || ""
    const phone = (data.get("phone") as string) || ""
    const type = (data.get("type") as string) || ""
    const message = (data.get("message") as string) || ""

    const text =
      `*New Membership Application — Inyibiba Yenkolo*\n\n` +
      `*Name:* ${name}\n` +
      `*Email:* ${email}\n` +
      `*Phone:* ${phone || "—"}\n` +
      `*Membership type:* ${type}\n` +
      `*Message:* ${message || "—"}`

    const waUrl = `https://wa.me/27603116777?text=${encodeURIComponent(text)}`
    window.open(waUrl, "_blank", "noopener,noreferrer")

    setSubmitted(true)
  }

  return (
    <>
      <PageHeader title={t("member.title")} subtitle={t("member.sub")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6">
          <Reveal>
            <span className="flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent">
              <HandHeart className="size-7" />
            </span>
            <h2 className="mt-5 font-heading text-2xl text-primary md:text-3xl">{t("member.why.title")}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t("member.why.body")}</p>

            <h3 className="mt-8 font-heading text-xl text-primary">{t("member.benefits.title")}</h3>
            <ul className="mt-4 space-y-3">
              {benefits.map((b) => (
                <li key={b.en} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-secondary" />
                  <span className="leading-relaxed text-muted-foreground">{b[locale]}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-heading text-xl text-primary">{t("member.types.title")}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {types.map((type) => (
                <span
                  key={type.label.en}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-foreground/80"
                >
                  <type.icon className="size-4 text-secondary" />
                  {type.label[locale]}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-6 md:p-8">
                <h2 className="font-heading text-2xl text-primary">{t("member.form.title")}</h2>
                {submitted ? (
                  <div className="mt-6 flex flex-col items-center gap-4 rounded-lg bg-secondary/10 p-8 text-center">
                    <CheckCircle2 className="size-12 text-secondary" />
                    <p className="leading-relaxed text-foreground/80">{t("member.form.success")}</p>
                  </div>
                ) : (
                  <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="name">{t("member.form.name")}</Label>
                      <Input id="name" name="name" required />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="email">{t("member.form.email")}</Label>
                      <Input id="email" name="email" type="email" required />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="phone">{t("member.form.phone")}</Label>
                      <Input id="phone" name="phone" type="tel" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="type">{t("member.form.type")}</Label>
                      <select
                        id="type"
                        name="type"
                        required
                        defaultValue=""
                        className="h-10 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <option value="" disabled>
                          {t("member.form.type")}
                        </option>
                        {types.map((type) => (
                          <option key={type.label.en} value={type.label.en}>
                            {type.label[locale]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="message">{t("member.form.message")}</Label>
                      <Textarea id="message" name="message" rows={4} />
                    </div>
                    <Button type="submit" className="mt-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      {t("member.form.submit")}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  )
}
