export type NavLink = { label: string; href: string }
export type NavGroup = { label: string; items: NavLink[] }

export type NavItem =
  | { label: string; href: string; groups?: never }
  | { label: string; href?: string; groups: NavGroup[] }

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Kadın",
    groups: [
      {
        label: "Giyim",
        items: [
          { label: "Tişört",       href: "/kadin/tisort" },
          { label: "Basic Tişört", href: "/kadin/basic-tisort" },
          { label: "Kapşonlu",     href: "/kadin/kapsonlu" },
          { label: "Pantolon",     href: "/kadin/pantolon" },
          { label: "Şort",         href: "/kadin/sort" },
        ],
      },
      {
        label: "Aksesuar",
        items: [
          { label: "Çanta", href: "/kadin/canta" },
          { label: "Bere",  href: "/kadin/bere" },
          { label: "Çorap", href: "/kadin/corap" },
        ],
      },
      {
        label: "Kampanya",
        items: [
          { label: "İkinci Ürüne %50 İndirim", href: "/kampanya/ikinci-urun" },
          { label: "Yeni Gelenler",            href: "/kampanya/yeni-gelenler" },
          { label: "İndirimli Ürünler",        href: "/kampanya/indirimli" },
        ],
      },
    ],
  },
  {
    label: "Erkek",
    groups: [
      {
        label: "Giyim",
        items: [
          { label: "Tişört",   href: "/erkek/tisort" },
          { label: "Kapşonlu", href: "/erkek/kapsonlu" },
          { label: "Pantolon", href: "/erkek/pantolon" },
          { label: "Şort",     href: "/erkek/sort" },
        ],
      },
      {
        label: "Aksesuar",
        items: [
          { label: "Çanta", href: "/erkek/canta" },
          { label: "Bere",  href: "/erkek/bere" },
          { label: "Çorap", href: "/erkek/corap" },
        ],
      },
    ],
  },
  {
    label: "Çanta",
    groups: [
      {
        label: "Kadın",
        items: [
          { label: "Omuz Çantası", href: "/canta/omuz" },
          { label: "El Çantası",   href: "/canta/el" },
          { label: "Sırt Çantası", href: "/canta/sirt" },
        ],
      },
      {
        label: "Erkek",
        items: [
          { label: "Sırt Çantası", href: "/canta/erkek-sirt" },
          { label: "Bel Çantası",  href: "/canta/bel" },
        ],
      },
    ],
  },
  { label: "Pixieblok Dünyası", href: "/dunya" },
  { label: "Sale",              href: "/sale" },
]
