import { company } from "@/data/company";
import { isLocale } from "@/i18n/config";
import { fill, getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/meta";
import { Crumbs } from "@/components/site/Crumbs";
import { Container, PageHero } from "@/components/site/Sections";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/datenschutz", dict.privacy.metaTitle, dict.privacy.metaDescription);
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const page = dict.privacy;
  const line = `${company.address.street}, ${company.address.postalCode} ${dict.company.city}`;

  return (
    <>
      <Crumbs locale={locale} path="/datenschutz" title={page.title} />
      <PageHero eyebrow={page.eyebrow} title={page.title} image="/images/datenschutz-rampe.webp" imageAlt={page.alt} />
      <article className="prose-legal py-16 md:py-24">
        <Container className="max-w-3xl">
          {page.binding ? <p>{page.binding}</p> : null}
          <p>{page.updated}</p>

          <h2>{page.controllerTitle}</h2>
          <p>
            {company.legalName}
            <br />
            {line}
            <br />
            {dict.company.country}
            <br />
            E-Mail:{" "}
            <a className="link-inline" href={`mailto:${company.emails.general}`}>
              {company.emails.general}
            </a>
            <br />
            {dict.contact.phone}:{" "}
            <a className="link-inline" href={`tel:${company.phones[0].tel}`}>
              {company.phones[0].display}
            </a>
          </p>

          <h2>{page.hostingTitle}</h2>
          <p>
            {page.hostingBefore}{" "}
            <a className="link-inline" href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
              vercel.com/legal/privacy-policy
            </a>
            {page.hostingAfter}
          </p>

          <h2>{page.logsTitle}</h2>
          <p>{page.logs}</p>

          <h2>{page.inquiryTitle}</h2>
          {page.inquiry.map((paragraph) => (
            <p key={paragraph}>{fill(paragraph, { dispatch: company.emails.dispatch })}</p>
          ))}

          <h2>{page.mapTitle}</h2>
          <p>{page.map}</p>

          <h2>{page.cookiesTitle}</h2>
          <p>{page.cookies}</p>

          <h2>{page.autoTitle}</h2>
          <p>{page.auto}</p>

          <h2>{page.rightsTitle}</h2>
          <p>{page.rights}</p>

          <h2>{page.complaintTitle}</h2>
          <p>
            {page.complaintBefore}{" "}
            <a className="link-inline" href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer">
              www.dsb.gv.at
            </a>
            {page.complaintAfter}
          </p>

          <h2>{page.securityTitle}</h2>
          <p>{page.security}</p>
        </Container>
      </article>
    </>
  );
}
