import Image from "next/image"
import type { ReactNode } from "react"
import { Reveal } from "@/components/reveal"

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-muted">
      <Image
        src="/images/rockart-landscape.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-25"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 text-center md:px-6 md:py-20">
        <Reveal>
          <h1 className="font-heading text-4xl text-balance text-primary md:text-5xl">{title}</h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {subtitle}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  )
}
