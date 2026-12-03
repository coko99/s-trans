import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/company";
import { services } from "@/data/services";
import { href, htmlLang, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/ueber-uns",
    "/leistungen",
    "/fuhrpark",
    "/galerie",
    "/kontakt",
    "/transportanfrage",
    "/impressum",
    "/datenschutz",
    ...services.map((service) => `/leistungen/${service.slug}`),
  ];

  return locales.flatMap((locale) =>
    paths.map((path) => {
      const languages: Record<string, string> = { "x-default": `${siteUrl}${href("de", path)}` };
      for (const item of locales) languages[htmlLang[item]] = `${siteUrl}${href(item, path)}`;
      return {
        url: `${siteUrl}${href(locale, path)}`,
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 1 : path.startsWith("/leistungen/") ? 0.7 : 0.8,
        alternates: { languages },
      } as const;
    }),
  );
}
