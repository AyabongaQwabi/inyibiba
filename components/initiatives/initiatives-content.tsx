"use client"

import Link from "next/link"
import { ImageIcon, Target, Sparkles, ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"
import { initiatives } from "@/lib/content"

export function InitiativesContent() {
  const { t, locale } = useI18n()

  return (
    <>
      <PageHeader title={t("init.title")} subtitle={t("init.sub")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 md:px-6">
          {initiatives.map((item, i) => (
            <Reveal key={item.slug} delay={(i % 2) * 100}>
              <Card className="overflow-hidden border-border bg-card transition-shadow hover:shadow-lg">
                <div className="grid md:grid-cols-5">
                  <div className="relative flex min-h-44 items-center justify-center bg-muted md:col-span-2 parchment-texture">
                    <div className="flex flex-col items-center gap-2 p-6 text-center text-muted-foreground">
                      <ImageIcon className="size-10 text-accent" aria-hidden />
                      <span className="text-xs uppercase tracking-widest">{t("init.gallery")}</span>
                    </div>
                  </div>
                  <CardContent className="flex flex-col gap-5 p-8 md:col-span-3">
                    <h2 className="font-heading text-2xl text-primary text-balance">{item.title[locale]}</h2>
                    <p className="leading-relaxed text-muted-foreground">{item.description[locale]}</p>

                    <div>
                      <h3 className="flex items-center gap-2 font-medium text-secondary">
                        <Target className="size-4" />
                        {t("init.objectives")}
                      </h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {item.objectives.map((obj) => (
                          <li
                            key={obj.en}
                            className="rounded-full border border-border bg-muted px-3 py-1 text-sm text-foreground/80"
                          >
                            {obj[locale]}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="flex items-center gap-2 font-medium text-secondary">
                        <Sparkles className="size-4" />
                        {t("init.impact")}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.impact[locale]}</p>
                    </div>

                    <Button
                      nativeButton={false}
                      render={
                        <Link href="/membership">
                          {t("init.register")}
                          <ArrowRight className="size-4" />
                        </Link>
                      }
                      className="mt-auto self-start bg-accent text-accent-foreground hover:bg-accent/90"
                    />
                  </CardContent>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
