# Faz 03 — shadcn/ui Kurulumu ✅ TAMAMLANDI

## Mevcut Durum
- Tailwind CSS 4 kurulu (`@import "tailwindcss"` — tek satır)
- CSS dosyası: `src/styles/globals.css`
- tsconfig `paths`: `"@/*": ["./src/*"]` ✅
- Henüz `components.json`, `src/lib/utils.ts` ve herhangi bir UI bileşeni yok

## Hedef
shadcn CLI ile gerekli altyapıyı kurmak ve birkaç temel bileşen ekleyerek
kurulumun çalıştığını doğrulamak.

---

## Adımlar

### 1. `shadcn init` çalıştır
```bash
# apps/web dizininde çalıştır
cd apps/web
pnpm dlx shadcn@latest init
```

CLI interaktif sorular sorar. Yanıtlarımız:

| Soru | Yanıt |
|---|---|
| Which style would you like to use? | **Default** |
| Which color would you like to use as base color? | **Neutral** |
| Would you like to use CSS variables for colors? | **Yes** |

**Bu komut şunları yapar:**
- `apps/web/components.json` → shadcn config dosyası oluşturur
- `apps/web/src/lib/utils.ts` → `cn()` helper fonksiyonu oluşturur (clsx + tailwind-merge)
- `apps/web/src/styles/globals.css` → Tailwind 4 uyumlu CSS değişkenlerini (tema renkleri) ekler
- `clsx`, `tailwind-merge`, `lucide-react`, `class-variance-authority` paketlerini kurar

### 2. `components.json` incelemesi
`init` sonrasında oluşan dosyanın doğru olduğunu kontrol edeceğiz:
```json
{
  "style": "default",
  "tailwind": {
    "config": "",          // Tailwind 4'te config dosyası yok, boş kalır
    "css": "src/styles/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui"
  }
}
```

### 3. İlk bileşenleri ekle (doğrulama)
```bash
# apps/web dizininde
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add input
```

Bu komutlar `src/components/ui/` altına doğrudan **senin kodun olarak** kopyalar:
- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`

### 4. Doğrulama — `page.tsx`'i güncelle
`src/app/page.tsx`'e geçici olarak Button ve Input import edip
`pnpm dev` ile görsel kontrol yaparız. Sonra temizleriz.

---

## Sonuç Klasör Yapısı
```
apps/web/src/
  components/
    ui/
      button.tsx
      input.tsx
  lib/
    utils.ts        ← cn() fonksiyonu
  styles/
    globals.css     ← Tailwind 4 tema değişkenleri eklenmiş
components.json     ← shadcn config (src ile aynı seviyede)
```

## Dikkat Edilecek Noktalar
- **Tailwind 4** ile shadcn artık `tailwind.config.js` yerine CSS değişkenlerini kullanır — config dosyasına dokunulmaz
- Bileşenler `src/components/ui/` altına gelir, buradan import edilir: `import { Button } from "@/components/ui/button"`
- shadcn bir kütüphane değil — kodu kopyalar. İstediğin zaman düzenleyebilirsin
