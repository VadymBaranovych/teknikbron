import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Points to src/i18n/request.ts (the default location for next-intl).
const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Illustrative photos come from the Unsplash CDN (see src/content/images.ts).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default withNextIntl(nextConfig);
