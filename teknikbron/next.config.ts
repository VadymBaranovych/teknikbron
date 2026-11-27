import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Points to src/i18n/request.ts (the default location for next-intl).
const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // Photos come from the Unsplash CDN, which resizes them itself (see the loader).
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};

export default withNextIntl(nextConfig);
