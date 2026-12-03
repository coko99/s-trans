import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/company";

/** Public indexing stays off while the preview password is in place. Set SITE_INDEXABLE=true only at launch. */
const indexable = process.env.SITE_INDEXABLE === "true";

export default function robots(): MetadataRoute.Robots {
  if (!indexable) {
    return {
      rules: { userAgent: "*", disallow: "/" },
      host: siteUrl,
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}