import { Suspense } from "react";
import { company } from "@/data/company";
import { getService } from "@/data/services";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/meta";
import { TransportForm } from "@/components/form/TransportForm";
import { Crumbs } from "@/components/site/Crumbs";
import { Container, PageHero } from "@/components/site/Sections";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/transportanfrage", dict.inquiryPage.metaTitle, dict.inquiryPage.metaDescription);
}

async function FormWithSelection({
  searchParams,
}: {
  searchParams: Promise<{ leistung?: string }>;
}) {
  const params = await searchParams;
  const service = params.leistung ? getService(params.leistung) : undefined;
  const initial = service && service.slug !== "transporte-fuer-privat-und-geschaeftskunden" ? service.slug : "";
  return <TransportForm initialTransport={initial} />;
}

export default async function InquiryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ leistung?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);

  return (
    <>
      <Crumbs locale={locale} path="/transportanfrage" title={dict.inquiryPage.title} />
      <PageHero
        eyebrow={dict.inquiryPage.eyebrow}
        title={dict.inquiryPage.title}
        lead={dict.inquiryPage.lead}
        image="/images/anfrage-abend.webp"
        imageAlt={dict.inquiryPage.alt}
      />
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <aside className="text-muted">
            <p className="text-xs tracking-[0.16em] uppercase">{dict.inquiryPage.dispatch}</p>
            <a className="link-inline mt-3 block text-lg text-navy" href={`mailto:${company.emails.dispatch}`}>
              {company.emails.dispatch}
            </a>
            <ul className="mt-6 space-y-2">
              {company.phones.map((phone) => (
                <li key={phone.tel}>
                  <a className="link-inline text-navy" href={`tel:${phone.tel}`}>
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
          <Suspense fallback={<div className="min-h-96 border border-line bg-white" />}>
            <FormWithSelection searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
