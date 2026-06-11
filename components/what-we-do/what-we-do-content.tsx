"use client"

import Link from "next/link"
import { Drum, Users, Sprout, Music, ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"

const areas = [
  {
    icon: Drum,
    titleKey: "wwd.heritage.title",
    bodyKey: "wwd.heritage.body",
    tone: "accent",
    items: {
      en: ["Ceremonies", "Storytelling", "Traditional knowledge", "Poetry", "Clan history"],
      xh: ["Imisitho", "Ukubalisa amabali", "Ulwazi lwemveli", "Imibongo", "Imbali yezizwe"],
    },
  },
  {
    icon: Users,
    titleKey: "wwd.youth.title",
    bodyKey: "wwd.youth.body",
    tone: "secondary",
    items: {
      en: ["Mentorship", "Youth leadership", "Competitions", "Cultural identity development"],
      xh: ["Ukucebisa", "Ubunkokeli bolutsha", "Ukhuphiswano", "Uphuhliso lwesazisi"],
    },
  },
  {
    icon: Sprout,
    titleKey: "wwd.economy.title",
    bodyKey: "wwd.economy.body",
    tone: "secondary",
    items: {
      en: ["Agricultural fairs", "Market access", "Skills development", "Local trade support"],
      xh: ["Imibhayisikiti yezolimo", "Ukufikelela kwimarike", "Ukuphuhliswa kwezakhono", "Inkxaso yorhwebo"],
    },
  },
  {
    icon: Music,
    titleKey: "wwd.arts.title",
    bodyKey: "wwd.arts.body",
    tone: "accent",
    items: {
      en: ["Traditional dance", "Music", "Festivals", "Cultural showcases"],
      xh: ["Umdaniso wesintu", "Umculo", "Imibhiyozo", "Imiboniso yenkcubeko"],
    },
  },
] as const

export function WhatWeDoContent() {
  const { t, locale } = useI18n()

  return (
    <>
      <PageHeader title={t("whatwedo.title")} subtitle={t("whatwedo.sub")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2 md:px-6">
          {areas.map((area, i) => {
            const accent = area.tone === "accent"
            return (
              <Reveal key={area.titleKey} delay={i * 100}>
                <Card className="group h-full border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="flex h-full flex-col gap-5 p-8">
                    <span
                      className={
                        accent
                          ? "flex size-14 items-center justify-center rounded-xl bg-accent/15 text-accent"
                          : "flex size-14 items-center justify-center rounded-xl bg-secondary/15 text-secondary"
                      }
                    >
                      <area.icon className="size-7" />
                    </span>
                    <div>
                      <h2 className="font-heading text-2xl text-primary">{t(area.titleKey)}</h2>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{t(area.bodyKey)}</p>
                    </div>
                    <ul className="mt-auto flex flex-wrap gap-2">
                      {area.items[locale].map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-border bg-muted px-3 py-1 text-sm text-foreground/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Button
            nativeButton={false}
            render={
              <Link href="/initiatives">
                {t("nav.initiatives")}
                <ArrowRight className="size-5" />
              </Link>
            }
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
          />
        </Reveal>
      </section>
    </>
  )
}
