"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/context"
import { pillars } from "@/lib/content"

export function Pillars() {
  const { t } = useI18n()

  return (
    <section className="relative bg-muted py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl text-balance text-primary md:text-4xl">
            {t("home.pillars.title")}
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">{t("home.pillars.sub")}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.titleKey} delay={i * 100}>
              <Card className="group h-full border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="flex h-full flex-col gap-4 p-6">
                  <span className="flex size-12 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
                    <p.icon className="size-6" />
                  </span>
                  <h3 className="font-heading text-lg text-primary">{t(p.titleKey)}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t(p.bodyKey)}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            href="/what-we-do"
            className="inline-flex items-center gap-2 font-medium text-secondary transition-colors hover:text-secondary/80"
          >
            {t("common.learnmore")}
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
