"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import { useI18n } from "@/lib/i18n/context"
import { navItems } from "@/lib/nav"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const { t } = useI18n()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label={t("brand.name")}>
          <span className="relative size-11 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/60">
            <Image src="/images/logo-color.png" alt="" fill sizes="44px" className="object-cover" />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-heading text-lg tracking-wide">{t("brand.name")}</span>
            <span className="text-[0.65rem] uppercase tracking-widest text-primary-foreground/70">
              {t("footer.values")}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-primary-foreground/10",
                  active ? "bg-primary-foreground/15 text-primary-foreground" : "text-primary-foreground/80",
                )}
              >
                {t(item.labelKey)}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button
            nativeButton={false}
            render={<Link href="/donate">{t("nav.donate")}</Link>}
            size="sm"
            className="ml-1 hidden bg-accent text-accent-foreground hover:bg-accent/90 sm:inline-flex"
          />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t("nav.menu")}
                  className="text-primary-foreground hover:bg-primary-foreground/10 lg:hidden"
                />
              }
            >
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-primary text-primary-foreground border-primary-foreground/20">
              <SheetHeader>
                <SheetTitle className="font-heading text-primary-foreground">{t("brand.name")}</SheetTitle>
              </SheetHeader>
              <nav className="mt-2 flex flex-col gap-1 px-2" aria-label="Mobile">
                {navItems.map((item) => {
                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:bg-primary-foreground/10",
                        active ? "bg-primary-foreground/15" : "text-primary-foreground/85",
                      )}
                    >
                      {t(item.labelKey)}
                    </Link>
                  )
                })}
                <Button
                  nativeButton={false}
                  render={<Link href="/donate">{t("nav.donate")}</Link>}
                  className="mt-3 bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => setOpen(false)}
                />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
