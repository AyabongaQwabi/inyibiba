"use client"

import { Calendar, MapPin, Megaphone, ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n/context"

type LocalizedText = { en: string; xh: string }

const events: { day: string; month: LocalizedText; title: LocalizedText; place: LocalizedText }[] = [
  {
    day: "14",
    month: { en: "MAR", xh: "KWINDLA" },
    title: { en: "African Food Fair Competition", xh: "Ukhuphiswano Lwokutya Kwesintu" },
    place: { en: "Community Grounds, Eastern Cape", xh: "Inkundla Yoluntu, Mpuma Koloni" },
  },
  {
    day: "05",
    month: { en: "APR", xh: "TSHAZIMPUZI" },
    title: { en: "Traditional Dance Competition", xh: "Ukhuphiswano Lomdaniso Wesintu" },
    place: { en: "Village Arena", xh: "Inkundla Yelali" },
  },
  {
    day: "22",
    month: { en: "MAY", xh: "CANZIBE" },
    title: { en: "Farmers' Vegetable Fair", xh: "Umboniso Wemifuno Wabalimi" },
    place: { en: "Market Square", xh: "Indawo Yemarike" },
  },
  {
    day: "16",
    month: { en: "JUN", xh: "ISILIMELA" },
    title: { en: "Youth Heritage Day", xh: "Usuku Lwelifa Lolutsha" },
    place: { en: "Cultural Centre", xh: "Iziko Lenkcubeko" },
  },
]

const announcements: { title: LocalizedText; body: LocalizedText }[] = [
  {
    title: { en: "Call for Cultural Advisors", xh: "Isimemo Sabacebisi Benkcubeko" },
    body: {
      en: "We are inviting elders and knowledge keepers to join our advisory circle.",
      xh: "Simema abadala nabagcini bolwazi ukuba bajoyine isangqa sethu sokucebisa.",
    },
  },
  {
    title: { en: "New Knowledge Hub Recordings", xh: "Iirekhodi Ezintsha Zeziko Lolwazi" },
    body: {
      en: "Fresh elder interviews and praise poetry have been added to the archive.",
      xh: "Udliwano-ndlebe olutsha nabadala kunye nezibongo zongezwe kwindawo yokugcina.",
    },
  },
]

export function NewsContent() {
  const { t, locale } = useI18n()

  return (
    <>
      <PageHeader title={t("news.title")} subtitle={t("news.sub")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <h2 className="font-heading text-2xl text-primary md:text-3xl">{t("news.upcoming")}</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {events.map((event, i) => (
              <Reveal key={event.title.en} delay={i * 100}>
                <Card className="group h-full border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="flex items-start gap-5 p-6">
                    <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <span className="font-heading text-2xl leading-none">{event.day}</span>
                      <span className="text-[0.6rem] font-medium uppercase tracking-wide">{event.month[locale]}</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-heading text-lg leading-snug text-primary">{event.title[locale]}</h3>
                      <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="size-4 text-accent" />
                        {event.place[locale]}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-3 md:px-6">
          <Reveal className="md:col-span-2">
            <h2 className="flex items-center gap-2 font-heading text-2xl text-primary md:text-3xl">
              <Megaphone className="size-6 text-accent" />
              {t("news.announcements")}
            </h2>
            <div className="mt-6 flex flex-col gap-4">
              {announcements.map((a) => (
                <Card key={a.title.en} className="border-border bg-card">
                  <CardContent className="p-6">
                    <h3 className="font-heading text-lg text-primary">{a.title[locale]}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{a.body[locale]}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="flex items-center gap-2 font-heading text-2xl text-primary md:text-3xl">
              <Calendar className="size-6 text-accent" />
              {t("news.calendar")}
            </h2>
            <Card className="mt-6 border-border bg-card">
              <CardContent className="flex flex-col divide-y divide-border p-0">
                {events.map((event) => (
                  <div key={event.title.en} className="flex items-center gap-3 p-4">
                    <span className="font-heading text-sm text-secondary">
                      {event.day} {event.month[locale]}
                    </span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                    <span className="text-sm text-foreground/80">{event.title[locale]}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  )
}
