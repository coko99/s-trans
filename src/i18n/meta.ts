import type { Metadata } from "next";
import { company, siteUrl } from "@/data/company";
import { href, htmlLang, locales, ogLocale, type Locale } from "@/i18n/config";

export function pageMetadata(locale: Locale, path: string, title: string, description: string, absolute = false): Metadata {
  const languages: Record<string, string> = { "x-default": `${siteUrl}${href("de", path)}` };
  for (const item of locales) languages[htmlLang[item]] = `${siteUrl}${href(item, path)}`;
  const fullTitle = absolute ? title : `${title} | ${company.brand}`;
  const image = `${siteUrl}/og.jpg`;

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `${siteUrl}${href(locale, path)}`,
      languages,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${siteUrl}${href(locale, path)}`,
      locale: ogLocale[locale],
      images: [{ url: image, width: 1200, height: 630, alt: company.brand }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: process.env.SITE_INDEXABLE === "true" ? { index: true, follow: true } : { index: false, follow: false },
  };
}