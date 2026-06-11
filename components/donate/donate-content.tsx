"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, Sprout, Users, BookOpen, Drum } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { useI18n } from "@/lib/i18n/context"
import { cn } from "@/lib/utils"

type LocalizedText = { en: string; xh: string }

const amounts = [100, 250, 500, 1000]

const impact: { icon: typeof Sprout; value: string; label: LocalizedText }[] = [
  { icon: Sprout, value: "R250", label: { en: "Seeds for a farming family", xh: "Imbewu yosapho olulimayo" } },
  { icon: BookOpen, value: "R500", label: { en: "A workshop for ten learners", xh: "Indawo yokufunda yabafundi abali-10" } },
  { icon: Drum, value: "R1000", label: { en: "Instruments for a dance troupe", xh: "Izixhobo zeqela lomdaniso" } },
  { icon: Users, value: "R2500", label: { en: "A full community heritage day", xh: "Usuku lwelifa loluntu olupheleleyo" } },
]

export function DonateContent() {
  const { t, locale } = useI18n()
  const [selected, setSelected] = useState<number | null>(250)

  const tabs = [
    { value: "once", label: t("donate.once") },
    { value: "monthly", label: t("donate.monthly") },
    { value: "sponsor", label: t("donate.sponsor") },
  ]

  return (
    <>
      <PageHeader title={t("donate.title")} subtitle={t("donate.sub")} />

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6">
          <Reveal>
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-6 md:p-8">
                <Tabs defaultValue="once">
                  <TabsList className="w-full">
                    {tabs.map((tab) => (
                      <TabsTrigger key={tab.value} value={tab.value} className="flex-1">
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {tabs.map((tab) => (
                    <TabsContent key={tab.value} value={tab.value} className="pt-6">
                      <p className="font-medium text-primary">{t("donate.choose")}</p>
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        {amounts.map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => setSelected(amount)}
                            className={cn(
                              "rounded-lg border px-4 py-3 text-center font-heading text-lg transition-colors",
                              selected === amount
                                ? "border-secondary bg-secondary/10 text-secondary"
                                : "border-border bg-muted text-foreground/80 hover:border-secondary/50",
                            )}
                          >
                            R{amount}
                          </button>
                        ))}
                      </div>
                      <div className="mt-4 flex flex-col gap-1.5">
                        <label htmlFor="custom" className="text-sm text-muted-foreground">
                          {t("donate.custom")}
                        </label>
                        <Input
                          id="custom"
                          type="number"
                          min={1}
                          placeholder="R"
                          onChange={() => setSelected(null)}
                        />
                      </div>
                      <Button className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                        <Heart className="size-5" />
                        {t("donate.cta")}
                      </Button>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-xl border border-border shadow-sm">
              <Image
                src="/images/rockart-landscape.png"
                alt="Rock art landscape depicting community life"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <h2 className="font-heading text-2xl text-primary md:text-3xl">{t("donate.impact.title")}</h2>
            <div className="mt-6 flex flex-col gap-4">
              {impact.map((item) => (
                <Card key={item.value} className="border-border bg-card">
                  <CardContent className="flex items-center gap-4 p-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
                      <item.icon className="size-6" />
                    </span>
                    <div>
                      <span className="font-heading text-lg text-primary">{item.value}</span>
                      <p className="text-sm text-muted-foreground">{item.label[locale]}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
