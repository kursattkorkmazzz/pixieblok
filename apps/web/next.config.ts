import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mobil cihazlardan geliştirme sunucusuna erişimi izin ver (HMR için)
  allowedDevOrigins: ["192.168.1.6", "192.168.1.*"],
};

export default nextConfig;
