# Faz 05 — Header Komponenti ✅ TAMAMLANDI

## Genel Davranış
- Sticky (fixed top-0), tüm sayfalarda görünür
- z-index yüksek, içeriğin üzerinde kalır
- Desktop ve Mobile için ayrı layout

---

## Desktop (md ve üzeri)

### Görünüm
```
[ Pixieblok ]  [ Kadın  Erkek  Çanta  Pixieblok Dünyası  Sale ]  [ 👤  🛒 ]
```

### Davranış
- **Default:** Arkaplan `transparent`
- **Hover (mouse header üzerindeyken):** Arkaplan `bg-white`, hafif `shadow-sm`
- Geçiş: `transition-colors duration-200`
- Yükseklik: `h-16` (64px)
- useState ile `isHovered` kontrolü (CSS hover yerine JS — dropdown açıkken de beyaz kalması için)

### Mega Menu
- Kategoride `groups` varsa → Trigger + Mega Panel
- Kategoride `groups` yoksa → Direkt link (Sale, Pixieblok Dünyası)
- Panel: Header'ın tam altından, full-width, `bg-white`, `shadow-md`
- Kolon yapısı: Grup başlığı (bold, küçük caps) + altında item listesi
- Hover item → `text-primary` (mor)

---

## Mobile (md altı)

### Görünüm
```
[ 👤 ]          [ Pixieblok ]          [ 🛒  ☰ ]
```

### Davranış
- Arkaplan her zaman `transparent` (hover efekti yok)
- Hamburger'a tıklanınca → shadcn `Sheet` (sağdan kayan drawer)
- Sheet içinde nav linkleri dikey liste halinde
- Alt kategoriler accordion ile açılır (shadcn `Accordion`)

---

## Oluşturulacak Dosyalar

```
apps/web/src/
  config/
    navigation.ts              ← nav veri yapısı + tipler
  hooks/
    use-is-mobile.ts           ← ekran genişliği hook'u (md breakpoint: 768px)
  components/
    layout/
      header.tsx               ← ana header (Client Component)
      desktop-nav.tsx          ← mega menu (Client Component)
      mobile-nav.tsx           ← Sheet + Accordion (Client Component)
      header-icons.tsx         ← Cart + Profile ikonları
```

`apps/web/src/app/layout.tsx` → Header buraya eklenir.

---

## `use-device-type.ts` Hook'u

**Paketler:**
- `react-responsive` → `useMediaQuery` ile medya sorguları
- `client-only` → yanlışlıkla Server Component'e import edilirse build-time hata verir

```ts
// src/hooks/use-device-type.ts
import 'client-only'
import { useMediaQuery } from 'react-responsive'

type DeviceType = "mobile" | "tablet" | "desktop"

export function useDeviceType(): DeviceType {
  const isMobile = useMediaQuery({ maxWidth: 767 })
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 })

  if (isMobile) return "mobile"
  if (isTablet) return "tablet"
  return "desktop"
}
```

**Breakpoint tablosu (Tailwind uyumlu):**
| Değer | Aralık |
|---|---|
| `"mobile"` | < 768px |
| `"tablet"` | 768px – 1023px |
| `"desktop"` | ≥ 1024px |

**Kullanımı:**
```ts
const device = useDeviceType()
// Header'da: device === "mobile" ? <MobileHeader /> : <DesktopHeader />
// tablet → desktop layout görür
```

**Bilinen davranış:** SSR sırasında `react-responsive` ekran genişliğini bilemez, ilk render'da `"desktop"` döner. Hydration sonrası (~100ms) doğru değere geçer. Kabul edilmiş davranış.

**İleride eklenebilecek diğer hook'lar (`hooks/` altına):**
| Hook | Amaç |
|---|---|
| `use-scroll-position.ts` | Scroll Y pozisyonunu takip eder |
| `use-cart.ts` | Sepet state'i (Zustand store wrapper) |
| `use-outside-click.ts` | Dışarı tıklamayı algılar (dropdown kapatma) |

---

## Navigation Veri Yapısı (`navigation.ts`)

```ts
export type NavLink  = { label: string; href: string }
export type NavGroup = { label: string; items: NavLink[] }
export type NavItem  =
  | { label: string; href: string; groups?: never }
  | { label: string; href?: string; groups: NavGroup[] }

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Kadın",
    groups: [
      { label: "Giyim",    items: [
        { label: "Tişört",       href: "/kadin/tisort" },
        { label: "Basic Tişört", href: "/kadin/basic-tisort" },
        { label: "Kapşonlu",     href: "/kadin/kapsonlu" },
        { label: "Pantolon",     href: "/kadin/pantolon" },
        { label: "Şort",         href: "/kadin/sort" },
      ]},
      { label: "Aksesuar", items: [
        { label: "Çanta", href: "/kadin/canta" },
        { label: "Bere",  href: "/kadin/bere" },
        { label: "Çorap", href: "/kadin/corap" },
      ]},
      { label: "Kampanya", items: [
        { label: "İkinci Ürüne %50 İndirim", href: "/kampanya/ikinci-urun" },
        { label: "Yeni Gelenler",            href: "/kampanya/yeni-gelenler" },
        { label: "İndirimli Ürünler",        href: "/kampanya/indirimli" },
      ]},
    ],
  },
  {
    label: "Erkek",
    groups: [
      { label: "Giyim",    items: [
        { label: "Tişört",   href: "/erkek/tisort" },
        { label: "Kapşonlu", href: "/erkek/kapsonlu" },
        { label: "Pantolon", href: "/erkek/pantolon" },
        { label: "Şort",     href: "/erkek/sort" },
      ]},
      { label: "Aksesuar", items: [
        { label: "Çanta", href: "/erkek/canta" },
        { label: "Bere",  href: "/erkek/bere" },
        { label: "Çorap", href: "/erkek/corap" },
      ]},
    ],
  },
  {
    label: "Çanta",
    groups: [
      { label: "Kadın", items: [
        { label: "Omuz Çantası", href: "/canta/omuz" },
        { label: "El Çantası",   href: "/canta/el" },
        { label: "Sırt Çantası", href: "/canta/sirt" },
      ]},
      { label: "Erkek", items: [
        { label: "Sırt Çantası", href: "/canta/erkek-sirt" },
        { label: "Bel Çantası",  href: "/canta/bel" },
      ]},
    ],
  },
  { label: "Pixieblok Dünyası", href: "/dunya" },
  { label: "Sale",              href: "/sale" },
]
```

---

## Kurulum Adımları

1. shadcn bileşenlerini kur:
   ```bash
   pnpm dlx shadcn@latest add navigation-menu sheet accordion
   ```
2. `src/config/navigation.ts` oluştur
3. `src/components/layout/header-icons.tsx` oluştur
4. `src/components/layout/desktop-nav.tsx` oluştur (mega menu)
5. `src/components/layout/mobile-nav.tsx` oluştur (Sheet + Accordion)
6. `src/components/layout/header.tsx` oluştur (hepsini birleştirir)
7. `src/app/layout.tsx` → Header'ı ekle
8. Dev server → görsel doğrulama

---

## Kullanılacak shadcn Bileşenleri
| Bileşen | Kullanım Yeri |
|---|---|
| `NavigationMenu` | Desktop mega menu |
| `Sheet` | Mobile drawer |
| `Accordion` | Mobile'da alt kategori açılır listesi |
| `Button` (ghost/icon) | Cart, Profile, Hamburger ikonları |

## Kullanılacak Lucide İkonları
| İkon | Yer |
|---|---|
| `ShoppingCart` | Desktop sağ + Mobile sağ |
| `User` | Desktop sağ + Mobile sol |
| `Menu` | Mobile hamburger |
| `X` | Sheet kapatma (sheet kendi halleder) |

---

## Doğrulama
- Desktop: Hover'da beyaz arkaplan, mega menu açılıyor
- Desktop: Sale ve Pixieblok Dünyası direkt link (trigger yok)
- Mobile: Her zaman transparent, hamburger drawer açılıyor
- Mobile: Accordion ile alt kategoriler toggle ediliyor
- layout.tsx'e eklenince tüm sayfalarda görünüyor
