"use client"

import Image from "next/image"
import { Eye, Target, Check } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n/context"

const missionKeys = [
  "about.mission.1",
  "about.mission.2",
  "about.mission.3",
  "about.mission.4",
  "about.mission.5",
  "about.mission.6",
]

export function AboutContent() {
  const { t } = useI18n()

  return (
    <>
      <PageHeader title={t("about.title")} subtitle={t("brand.tagline")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-6">
          <Reveal>
            <p className="text-pretty text-lg leading-relaxed text-foreground/85">{t("about.intro")}</p>
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-secondary">
              {t("footer.values")}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl border border-border bg-muted p-8 shadow-lg">
              <Image
                src="/images/logo-color.png"
                alt="Inyibiba Yenkolo official crest"
                width={520}
                height={520}
                className="h-auto w-full max-w-md object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2 md:px-6">
          <Reveal>
            <Card className="h-full border-border bg-card">
              <CardContent className="flex h-full flex-col gap-4 p-8">
                <span className="flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Eye className="size-7" />
                </span>
                <h2 className="font-heading text-2xl text-primary">{t("about.vision.title")}</h2>
                <p className="leading-relaxed text-muted-foreground">{t("about.vision.body")}</p>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={120}>
            <Card className="h-full border-border bg-card">
              <CardContent className="flex h-full flex-col gap-4 p-8">
                <span className="flex size-14 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                  <Target className="size-7" />
                </span>
                <h2 className="font-heading text-2xl text-primary">{t("about.mission.title")}</h2>
                <ul className="space-y-3">
                  {missionKeys.map((key) => (
                    <li key={key} className="flex items-start gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-secondary" />
                      <span className="leading-relaxed text-muted-foreground">{t(key)}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  )
}
