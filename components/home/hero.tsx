"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Heart, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ParchmentParticles } from "@/components/parchment-particles"
import { useI18n } from "@/lib/i18n/context"

export function Hero() {
  const { t } = useI18n()

  return (
    <section className="relative overflow-hidden bg-muted">
      <Image
        src="/images/rockart-landscape.png"
        alt="Southern African rock art depicting hunters, cattle, and a chief"
        fill
        sizes="100vw"
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/75 to-background" />

      {/* Sunrise glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-10 size-72 -translate-x-1/2 rounded-full bg-accent/30 blur-3xl"
        style={{ animation: "sunrise 1.6s ease-out both" }}
      />

      <ParchmentParticles count={16} />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center md:px-6 md:py-32">
        <span className="relative mb-8 size-24 overflow-hidden rounded-full ring-4 ring-accent/50 shadow-xl md:size-28">
          <Image src="/images/logo-color.png" alt="Inyibiba Yenkolo emblem" fill sizes="112px" className="object-cover" />
        </span>

        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-secondary">
          {t("brand.tagline")}
        </p>

        <h1 className="font-heading text-4xl leading-tight text-balance text-primary sm:text-5xl md:text-6xl">
          {t("hero.headline")}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-foreground/80 md:text-lg">
          {t("hero.sub")}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <Button
            nativeButton={false}
            render={
              <Link href="/membership">
                <UserPlus className="size-5" />
                {t("hero.join")}
              </Link>
            }
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
          />
          <Button
            nativeButton={false}
            render={
              <Link href="/donate">
                <Heart className="size-5" />
                {t("hero.support")}
              </Link>
            }
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          />
          <Button
            nativeButton={false}
            render={
              <Link href="/about">
                {t("common.learnmore")}
                <ArrowRight className="size-5" />
              </Link>
            }
            size="lg"
            variant="outline"
            className="border-primary/30 bg-background/60 text-primary hover:bg-background"
          />
        </div>
      </div>
    </section>
  )
}
