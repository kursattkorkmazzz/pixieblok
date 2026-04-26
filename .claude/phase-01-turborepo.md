# Faz 01 — Turborepo + Monorepo Kurulumu ✅ TAMAMLANDI

## Hedef
Tüm uygulamaların (web, api, shared) birlikte yaşayacağı turborepo monorepo iskeletini kurmak.

## Son Klasör Yapısı
```
pixieblok/
  apps/
    web/                  # Next.js 15 uygulaması
  packages/
    api/                  # Supabase query fonksiyonları
    shared/               # Ortak TypeScript tipleri + util'ler
    ui/                   # Paylaşımlı React bileşenleri (shadcn base)
  supabase/               # Supabase CLI workspace (Faz 02'de doldurulacak)
  .gitignore
  turbo.json
  package.json            # Root — pnpm workspaces
  pnpm-workspace.yaml
```

## Kullanılacak Araçlar
- **pnpm** — paket yöneticisi (turborepo ile en iyi uyum)
- **Turborepo** — build pipeline + task orchestration
- **TypeScript** — tüm paketlerde

---

## Adımlar

### 1. Root Proje İskeleti
```bash
# pixieblok/ içinde
pnpm init
```

`package.json` (root):
```json
{
  "name": "pixieblok",
  "private": true,
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "lint": "turbo lint",
    "type-check": "turbo type-check"
  },
  "devDependencies": {
    "turbo": "latest",
    "typescript": "^5"
  }
}
```

`pnpm-workspace.yaml`:
```yaml
packages:
  - "apps/*"
  - "packages/*"
```

### 2. turbo.json
```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {},
    "type-check": {}
  }
}
```

### 3. apps/web — Next.js Kurulumu
```bash
cd apps
pnpm create next-app@latest web --typescript --tailwind --app --src-dir --no-git
cd web
# shadcn init
pnpm dlx shadcn@latest init
```

`apps/web/package.json` name alanı: `"name": "@pixieblok/web"`

### 4. packages/shared Kurulumu
```bash
mkdir -p packages/shared/src
```

`packages/shared/package.json`:
```json
{
  "name": "@pixieblok/shared",
  "version": "0.0.1",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    ".": "./src/index.ts"
  }
}
```

`packages/shared/src/index.ts`: boş export — tipler Faz 04'te eklenecek.

### 5. packages/api Kurulumu
```bash
mkdir -p packages/api/src
```

`packages/api/package.json`:
```json
{
  "name": "@pixieblok/api",
  "version": "0.0.1",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    ".": "./src/index.ts"
  },
  "dependencies": {
    "@pixieblok/shared": "workspace:*",
    "@supabase/supabase-js": "^2"
  }
}
```

`packages/api/src/index.ts`: boş export — query fonksiyonları Faz 05'te eklenecek.

### 6. packages/ui Kurulumu (isteğe bağlı başlangıç)
```bash
mkdir -p packages/ui/src
```

`packages/ui/package.json`:
```json
{
  "name": "@pixieblok/ui",
  "version": "0.0.1",
  "main": "./src/index.ts",
  "peerDependencies": {
    "react": "^18 || ^19",
    "react-dom": "^18 || ^19"
  }
}
```

### 7. apps/web'e Bağımlılıkları Ekle
```bash
cd apps/web
pnpm add @pixieblok/shared@workspace:* @pixieblok/api@workspace:* @pixieblok/ui@workspace:*
pnpm add @supabase/supabase-js @supabase/ssr zustand
```

### 8. Root'tan Tümünü Yükle
```bash
cd ../..  # root'a dön
pnpm install
```

---

## Doğrulama
```bash
pnpm dev          # apps/web localhost:3000'de açılmalı
pnpm type-check   # tüm paketlerde TypeScript hata olmamalı
```
- `apps/web`'den `@pixieblok/shared` import edildiğinde TypeScript hatası olmamalı
- Turborepo `turbo dev` ile web uygulamasını başlatabilmeli

## Bir Sonraki Faz
→ [Faz 02 — Supabase CLI Local Kurulum](./phase-02-supabase-local.md)
