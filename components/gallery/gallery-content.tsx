"use client"

import Image from "next/image"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/context"

type LocalizedText = { en: string; xh: string }

const items: { src: string; alt: LocalizedText; span: string }[] = [
  {
    src: "/images/gallery/traditional-attire.png",
    alt: { en: "Traditional attire and beadwork", xh: "Izambatho zesintu neentsimbi" },
    span: "row-span-2",
  },
  {
    src: "/images/gallery/community-event.png",
    alt: { en: "Community gathering", xh: "Indibano yoluntu" },
    span: "",
  },
  {
    src: "/images/gallery/dance.png",
    alt: { en: "Traditional dance performance", xh: "Umboniso womdaniso wesintu" },
    span: "",
  },
  {
    src: "/images/gallery/agriculture.png",
    alt: { en: "Farmers and fresh produce", xh: "Abalimi nemveliso entsha" },
    span: "row-span-2",
  },
  {
    src: "/images/gallery/heritage.png",
    alt: { en: "Heritage celebration", xh: "Umbhiyozo welifa" },
    span: "",
  },
  {
    src: "/images/gallery/education.png",
    alt: { en: "Cultural education with elders", xh: "Imfundo yenkcubeko nabadala" },
    span: "",
  },
]

export function GalleryContent() {
  const { t, locale } = useI18n()

  return (
    <>
      <PageHeader title={t("gallery.title")} subtitle={t("gallery.sub")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[240px]">
            {items.map((item, i) => (
              <Reveal
                key={item.src}
                delay={i * 80}
                className={`group relative overflow-hidden rounded-xl border border-border shadow-sm ${item.span}`}
              >
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={item.alt[locale]}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 right-3 text-sm font-medium text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.alt[locale]}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
