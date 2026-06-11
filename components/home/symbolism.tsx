"use client"

import { Sun, TreePine, HandHeart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/context"

const symbols = [
  { icon: Sun, titleKey: "home.sym.sun.title", bodyKey: "home.sym.sun.body" },
  { icon: TreePine, titleKey: "home.sym.tree.title", bodyKey: "home.sym.tree.body" },
  { icon: HandHeart, titleKey: "home.sym.hands.title", bodyKey: "home.sym.hands.body" },
]

export function Symbolism() {
  const { t } = useI18n()

  return (
    <section className="relative bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl text-balance text-primary md:text-4xl">
            {t("home.symbolism.title")}
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">{t("home.symbolism.sub")}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {symbols.map((s, i) => (
            <Reveal key={s.titleKey} delay={i * 120}>
              <Card className="h-full border-border bg-card transition-shadow hover:shadow-lg">
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                  <span className="flex size-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <s.icon className="size-8" />
                  </span>
                  <h3 className="font-heading text-xl text-primary">{t(s.titleKey)}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t(s.bodyKey)}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
