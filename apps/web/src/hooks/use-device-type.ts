import "client-only"
import { useMediaQuery } from "react-responsive"

export type DeviceType = "mobile" | "tablet" | "desktop"

/**
 * Ekran genişliğine göre cihaz tipini döndürür.
 * - mobile  : < 768px
 * - tablet  : 768px – 1023px
 * - desktop : ≥ 1024px
 *
 * NOT: SSR sırasında react-responsive ekran genişliğini bilemez,
 * hydration öncesi "desktop" döner (~100ms flash — kabul edilmiş davranış).
 *
 * Sadece Client Component'lerde kullanılabilir.
 * Server Component'e import edilirse build-time hata verir (client-only).
 */
export function useDeviceType(): DeviceType {
  const isMobile = useMediaQuery({ maxWidth: 767 })
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 })

  if (isMobile) return "mobile"
  if (isTablet) return "tablet"
  return "desktop"
}
