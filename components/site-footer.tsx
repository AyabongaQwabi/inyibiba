"use client"

import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, MessageCircle, Camera, Video } from "lucide-react"
import { useI18n } from "@/lib/i18n/context"
import { navItems } from "@/lib/nav"

export function SiteFooter() {
  const { t } = useI18n()

  return (
    <footer className="relative mt-auto bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="relative size-12 overflow-hidden rounded-full ring-2 ring-accent/60">
              <Image src="/images/logo-color.png" alt="" fill sizes="48px" className="object-cover" />
            </span>
            <span className="font-heading text-xl">{t("brand.name")}</span>
          </div>
          <p className="text-sm leading-relaxed text-primary-foreground/75">{t("footer.about")}</p>
          <p className="text-xs uppercase tracking-widest text-accent">{t("footer.values")}</p>
        </div>

        <div>
          <h3 className="font-heading text-lg">{t("footer.explore")}</h3>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-lg">{t("nav.contact")}</h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>Eastern Cape, South Africa</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-accent" />
              <a href="mailto:hello@inyibiba.org.za" className="hover:text-accent">
                hello@inyibiba.org.za
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-accent" />
              <a href="tel:+27000000000" className="hover:text-accent">
                +27 00 000 0000
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-lg">{t("footer.connect")}</h3>
          <div className="mt-4 flex gap-3">
            {[
              { icon: MessageCircle, label: "Facebook" },
              { icon: Camera, label: "Instagram" },
              { icon: Video, label: "YouTube" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
          <Link
            href="/membership"
            className="mt-6 inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
          >
            {t("nav.join")}
          </Link>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-primary-foreground/60 md:px-6">
          &copy; {new Date().getFullYear()} {t("brand.name")}. {t("footer.rights")}
        </div>
      </div>
    </footer>
  )
}
