export type NavItem = {
  href: string
  labelKey: string
}

export const navItems: NavItem[] = [
  { href: "/", labelKey: "nav.home" },
  { href: "/about", labelKey: "nav.about" },
  { href: "/what-we-do", labelKey: "nav.whatwedo" },
  { href: "/knowledge-hub", labelKey: "nav.education" },
  { href: "/membership", labelKey: "nav.membership" },
  { href: "/contact", labelKey: "nav.contact" },
]
