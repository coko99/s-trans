import { Suspense } from "react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ContactFab } from "@/components/site/ContactFab";
import { OrganizationJsonLd } from "@/components/site/JsonLd";

export const instant = false;

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "de";
  const dict = getDictionary(locale);

  return (
    <>
      <OrganizationJsonLd locale={locale} dict={dict} />
      <a className="skip-link" href="#inhalt">
        {dict.skip}
      </a>
      <Suspense fallback={<div className="h-[6.75rem]" />}>
        <Header />
      </Suspense>
      <main id="inhalt">{children}</main>
      <Footer locale={locale} dict={dict} />
      <ContactFab />
    </>
  );
}
