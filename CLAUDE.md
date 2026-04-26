# Pixieblok — Claude Çalışma Kuralları

## Çalışma Akışı (KESİNLİKLE UYULACAK)

1. **Her görev için önce plan yap.** Herhangi bir implementasyona başlamadan önce `.claude/` altındaki ilgili faz dosyasını oluştur veya güncelle, planı kullanıcıya sun ve onay al.
2. **Onay almadan kod yazma.** Plan sunulduktan sonra kullanıcı "başla", "yap" veya açık bir onay vermeden implementasyona geçme.
3. **Faz planlarını güncel tut.** Bir faz tamamlandığında `PHASES.md` ve ilgili faz dosyası güncellenecek (durum, notlar, sapma varsa açıklama).

---

## Proje Yapısı

```
pixieblok/
  apps/
    web/              # @pixieblok/web — Next.js 16, React 19, Tailwind 4
  packages/
    api/              # @pixieblok/api — Supabase query katmanı
    shared/           # @pixieblok/shared — ortak TypeScript tipleri + util'ler
    ui/               # @pixieblok/ui — paylaşımlı React bileşenleri
  supabase/           # Supabase CLI workspace (migrations, seed, config)
  .claude/            # Faz planları (PHASES.md + phase-XX-*.md)
  turbo.json
  pnpm-workspace.yaml
  package.json        # Root — pnpm workspaces
```

---

## Teknoloji Stack'i

| Katman | Araç |
|---|---|
| Monorepo | Turborepo + pnpm workspaces |
| Frontend | Next.js 16 (App Router, TypeScript) |
| Veritabanı | Supabase Local → PostgreSQL |
| Auth | Supabase Auth |
| Dosya Depolama | Supabase Storage |
| Ödeme | Iyzico (ilerleyen fazda) |
| UI | Tailwind CSS 4 + shadcn/ui |
| State | Zustand (sepet yönetimi) |
| Paket Yöneticisi | pnpm |

---

## Faz Planları

Tüm faz planları `.claude/` klasöründe tutulur:
- **[PHASES.md](.claude/PHASES.md)** — faz indeksi ve durumları
- **phase-XX-*.md** — her faza ait detaylı implementasyon planı

Faz tamamlandığında:
- İlgili `phase-XX-*.md` başlığına `✅ TAMAMLANDI` eklenir
- `PHASES.md` tablosundaki durum güncellenir

---

## Geliştirme Komutları

```bash
pnpm dev          # tüm uygulamaları başlat (turbo)
pnpm build        # production build
pnpm type-check   # TypeScript kontrolü

pnpm db:start     # Supabase local başlat (Docker gerekli)
pnpm db:stop      # Supabase local durdur
pnpm db:reset     # migration + seed'i yeniden çalıştır
pnpm db:status    # Supabase bağlantı bilgilerini göster
```

---

## Kodlama Kuralları

- Tüm kod TypeScript ile yazılır.
- `apps/web` doğrudan Supabase sorgusu yazmaz; `@pixieblok/api` fonksiyonlarını kullanır.
- Ortak tipler `@pixieblok/shared`'de tanımlanır, her paketten import edilir.
- Server Component'lerde `packages/api` server-side Supabase client kullanır; Client Component'lerde browser client.
