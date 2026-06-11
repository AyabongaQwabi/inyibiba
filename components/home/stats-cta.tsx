"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { ParchmentParticles } from "@/components/parchment-particles"
import { useI18n } from "@/lib/i18n/context"

const stats = [
  { value: "8+", labelEn: "Flagship Initiatives", labelXh: "Amaphulo Aphambili" },
  { value: "12", labelEn: "Villages Reached", labelXh: "Iilali Ezifikelelweyo" },
  { value: "500+", labelEn: "Community Members", labelXh: "Amalungu Oluntu" },
  { value: "30+", labelEn: "Elders & Mentors", labelXh: "Abadala Nabacebisi" },
]

export function StatsCta() {
  const { t, locale } = useI18n()

  return (
    <>
      <section className="relative bg-secondary py-16 text-secondary-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="text-center">
            <h2 className="font-heading text-3xl text-balance md:text-4xl">{t("home.stats.title")}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.value} delay={i * 100} className="text-center">
                <div className="font-heading text-4xl md:text-5xl">{s.value}</div>
                <p className="mt-2 text-sm text-secondary-foreground/80">
                  {locale === "xh" ? s.labelXh : s.labelEn}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground">
        <Image
          src="/images/rockart-portrait.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-10"
        />
        <ParchmentParticles count={12} />
        <div className="relative mx-auto max-w-3xl px-4 text-center md:px-6">
          <Reveal>
            <h2 className="font-heading text-3xl text-balance md:text-4xl">{t("home.cta.title")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-primary-foreground/80">
              {t("home.cta.body")}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                render={
                  <Link href="/membership">
                    {t("hero.member")}
                    <ArrowRight className="size-5" />
                  </Link>
                }
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              />
              <Button
                nativeButton={false}
                render={<Link href="/donate">{t("hero.support")}</Link>}
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
