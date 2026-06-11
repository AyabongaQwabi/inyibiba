"use client"

import { BookOpen, Headphones, Mic, Scroll, Quote, Landmark } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { useI18n } from "@/lib/i18n/context"

type LocalizedText = { en: string; xh: string }

const videos: { id: string; title: LocalizedText; meta: LocalizedText }[] = [
  {
    id: "s8Oi_q3O7ew",
    title: { en: "Heritage & Cultural Traditions", xh: "Ilifa Nezithethe Zenkcubeko" },
    meta: { en: "Documentary · Watch on YouTube", xh: "Idokhumentari · Bukela kuYouTube" },
  },
  {
    id: "Um14TkAmEGA",
    title: { en: "Voices of the Community", xh: "Amazwi Oluntu" },
    meta: { en: "Feature · Watch on YouTube", xh: "Inqaku · Bukela kuYouTube" },
  },
]

const categories: { icon: typeof BookOpen; label: LocalizedText }[] = [
  { icon: BookOpen, label: { en: "Articles", xh: "Amanqaku" } },
  { icon: Headphones, label: { en: "Audio Recordings", xh: "Iirekhodi Zelizwi" } },
  { icon: Mic, label: { en: "Elder Interviews", xh: "Udliwano-ndlebe Nabadala" } },
  { icon: Landmark, label: { en: "Clan Histories", xh: "Imbali Yezizwe" } },
  { icon: Quote, label: { en: "Proverbs", xh: "Amaqhalo" } },
  { icon: Scroll, label: { en: "Traditional Stories", xh: "Amabali Esintu" } },
]

export function KnowledgeHubContent() {
  const { t, locale } = useI18n()

  return (
    <>
      <PageHeader title={t("edu.title")} subtitle={t("edu.sub")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <h2 className="font-heading text-2xl text-primary md:text-3xl">{t("edu.featured")}</h2>
          </Reveal>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {videos.map((item, i) => (
              <Reveal key={item.id} delay={i * 100}>
                <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    <iframe
                      className="absolute inset-0 size-full"
                      src={`https://www.youtube.com/embed/${item.id}`}
                      title={item.title[locale]}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  <div className="flex flex-col gap-1 p-6">
                    <h3 className="font-heading text-lg leading-snug text-primary">{item.title[locale]}</h3>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{item.meta[locale]}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <h2 className="font-heading text-2xl text-primary md:text-3xl">{t("edu.categories")}</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => (
              <Reveal key={cat.label.en} delay={i * 80}>
                <button
                  type="button"
                  className="flex w-full items-center gap-4 rounded-xl border border-border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:border-secondary hover:shadow-md"
                >
                  <span className="flex size-11 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
                    <cat.icon className="size-5" />
                  </span>
                  <span className="font-heading text-lg text-primary">{cat.label[locale]}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
