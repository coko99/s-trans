import type { Metadata, Viewport } from "next";
import { redirect } from "next/navigation";
import { company, siteUrl } from "@/data/company";
import { href, htmlLang, isLocale, locales, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { I18nProvider } from "@/i18n/provider";
import { DocumentShell } from "@/components/site/DocumentShell";
import "../globals.css";

export const instant = false;

export const viewport: Viewport = {
  themeColor: "#08111c",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const languages: Record<string, string> = { "x-default": href("de", "/") };
  for (const item of locales) languages[htmlLang[item]] = href(item, "/");

  return {
    metadataBase: new URL(siteUrl),
    title: { default: dict.meta.title, template: "%s | S-TRANSPORT" },
    description: dict.meta.description,
    keywords: [...dict.meta.keywords],
    applicationName: company.brand,
    authors: [{ name: company.legalName }],
    alternates: { canonical: href(locale, "/"), languages },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      siteName: company.brand,
      title: dict.meta.title,
      description: dict.meta.ogDescription,
      images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: `${company.brand} – Transport seit 2007` }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.ogDescription,
      images: [`${siteUrl}/og.jpg`],
    },
    robots: process.env.SITE_INDEXABLE === "true" ? { index: true, follow: true } : { index: false, follow: false },
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
      : {}),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) redirect("/de");
  const dict = getDictionary(locale);

  return (
    <DocumentShell lang={htmlLang[locale]}>
      <I18nProvider locale={locale} dict={dict}>
        {children}
      </I18nProvider>
    </DocumentShell>
  );
}
