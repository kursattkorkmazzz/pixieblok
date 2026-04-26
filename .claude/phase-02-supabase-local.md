# Faz 02 — Supabase CLI Local Kurulum ✅ TAMAMLANDI

## Hedef
Supabase'i Docker üzerinde local olarak çalıştırmak. Geliştirme boyunca cloud'a bağımlı olmadan tam bir Supabase ortamı (DB, Auth, Storage, Studio) ayağa kaldırmak.

## Ön Koşullar
- Docker Desktop kurulu ve çalışıyor olmalı
- Faz 01 tamamlanmış olmalı (turborepo root mevcut)

---

## Adımlar

### 1. Supabase CLI Kurulumu
```bash
# root package.json'a devDependency olarak ekle
pnpm add -Dw supabase
```

### 2. Supabase Workspace Başlat
```bash
# pixieblok/ root'unda çalıştır
npx supabase init
```
Bu komut `supabase/` klasörünü ve `supabase/config.toml` dosyasını oluşturur.

### 3. config.toml Ayarları
`supabase/config.toml` — proje adı ve port'ları ayarla:
```toml
project_id = "pixieblok"

[api]
port = 54321

[db]
port = 54322

[studio]
port = 54323

[auth]
site_url = "http://localhost:3000"
additional_redirect_urls = ["http://localhost:3000/**"]

[storage]
file_size_limit = "50MiB"
```

### 4. Local Supabase'i Başlat
```bash
npx supabase start
```

Başarılı çıktı örneği:
```
API URL: http://localhost:54321
GraphQL URL: http://localhost:54321/graphql/v1
DB URL: postgresql://postgres:postgres@localhost:54322/postgres
Studio URL: http://localhost:54323
Anon key: eyJ...
Service role key: eyJ...
```

Bu değerleri kaydet — bir sonraki adımda kullanılacak.

### 5. Environment Variables
`apps/web/.env.local` dosyası oluştur:
```env
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<supabase start çıktısındaki anon key>
SUPABASE_SERVICE_ROLE_KEY=<supabase start çıktısındaki service role key>
```

> `.env.local` dosyası `.gitignore`'a ekli olmalı — Next.js default olarak ekler.

### 6. Root .gitignore Güncelleme
Root `pixieblok/.gitignore`:
```gitignore
# deps
node_modules/
.pnpm-store/

# env
.env.local
.env*.local

# build
.next/
dist/

# supabase local volumes (docker data)
supabase/.branches/
supabase/.temp/
```

### 7. Migration Klasörünü Hazırla (İçerik Faz 03'te)
```bash
mkdir -p supabase/migrations
```
`supabase/migrations/` dizini şimdilik boş. Faz 03'te veritabanı şeması buraya eklenecek.

### 8. Seed Dosyası (İçerik Faz 03'te)
```bash
touch supabase/seed.sql
```
Faz 03'te geliştirme için örnek ürün verisi buraya eklenecek.

### 9. Root package.json'a Script Ekle
```json
{
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "db:start": "supabase start",
    "db:stop": "supabase stop",
    "db:reset": "supabase db reset",
    "db:status": "supabase status",
    "db:studio": "supabase studio"
  }
}
```

---

## Günlük Geliştirme Akışı
```bash
# Sabah — her şeyi başlat
pnpm db:start   # Supabase local (Docker)
pnpm dev        # Next.js + turborepo

# Akşam — durdur (isteğe bağlı)
pnpm db:stop
```

## Doğrulama
- `http://localhost:54323` → Supabase Studio açılmalı (Table Editor, Auth, Storage görünmeli)
- `http://localhost:54321/rest/v1/` → API endpoint erişilebilir olmalı
- `apps/web` içinde `@supabase/supabase-js` ile bağlantı kurulabilmeli

## Bir Sonraki Faz
→ Faz 03 — Veritabanı Şeması + Migration *(Ayrıca detaylandırılacak)*
