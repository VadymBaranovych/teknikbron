import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // Placeholder content must not be indexed. Enable with NEXT_PUBLIC_ALLOW_INDEXING=true.
  if (!site.allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" }, sitemap: `${site.url}/sitemap.xml` };
  }
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
