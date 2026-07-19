import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow iPhone / LAN testing against the machine IP without breaking HMR
  // hydration (blocked cross-origin HMR leaves the page as dead SSR HTML).
  allowedDevOrigins: ["127.0.0.1", "172.16.1.203", "localhost"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
