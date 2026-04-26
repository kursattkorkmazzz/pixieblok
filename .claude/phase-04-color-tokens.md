# Faz 04 — Renk Tokenları (globals.css) ✅ TAMAMLANDI

## Renk Paleti

| Token | Hex | Açıklama |
|---|---|---|
| `--background` | `#F2EBE0` | Sayfa zemini — sıcak krem |
| `--foreground` | `#2A2A2A` | Tüm metinler |
| `--card` | `#FFFFFF` | Ürün kartları, panel |
| `--card-foreground` | `#2A2A2A` | Kart içi metinler |
| `--primary` | `#8B6BC4` | Ana buton, link, fiyat — mor |
| `--primary-foreground` | `#FFFFFF` | Primary üzeri yazı |
| `--secondary` | `#B5C4A0` | İkincil buton, etiket — adaçayı yeşili |
| `--secondary-foreground` | `#2A2A2A` | Secondary üzeri yazı |
| `--accent` | `#E8C4A0` | Hover, badge, vurgu alanı — şeftali |
| `--accent-foreground` | `#2A2A2A` | Accent üzeri yazı |
| `--muted` | `#E8DDD0` | Disabled alan, placeholder bg |
| `--muted-foreground` | `#6B6560` | Placeholder yazı, meta bilgi |
| `--border` | `#DDD5C8` | Kart kenarı, input border |
| `--input` | `#DDD5C8` | Input border |
| `--ring` | `#8B6BC4` | Focus halkası |
| `--destructive` | *(shadcn default kırmızı)* | Silme, hata |

## Notlar
- Tüm renkler OKLCH formatında tanımlandı (Tailwind 4 standardı)
- Dark mode değişkenleri CSS'te mevcut ama tema switch özelliği eklenmeyecek
- Dosya: `apps/web/src/styles/globals.css`
