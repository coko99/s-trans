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
  return pageMetadata(locale, "/impressum", dict.imprint.metaTitle, dict.imprint.metaDescription);
}

export default async function ImpressumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const page = dict.imprint;
  const line = `${company.address.street}, ${company.address.postalCode} ${dict.company.city}`;
  const gaps = [company.representative ? null : page.gaps[0], company.tradeAuthority ? null : page.gaps[1], page.gaps[2] ?? null].filter(
    (item): item is string => Boolean(item),
  );
  const vars = { brand: company.brand, legal: company.legalName };

  return (
    <>
      <Crumbs locale={locale} path="/impressum" title={page.title} />
      <PageHero eyebrow={page.eyebrow} title={page.title} image="/images/impressum-allee.webp" imageAlt={page.alt} />
      <article className="prose-legal py-16 md:py-24">
        <Container className="max-w-3xl">
          {page.binding ? <p>{page.binding}</p> : null}
          {gaps.length > 0 ? (
            <aside className="border border-brass/50 bg-[#faf6ee] px-6 py-5">
              <h2 className="mt-0 font-serif text-2xl text-navy">{page.gapsTitle}</h2>
              <ul>
                {gaps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>{page.gapsNote}</p>
            </aside>
          ) : null}

          <h2>{page.ecg}</h2>
          <dl className="mt-6 space-y-4">
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.company}</dt>
              <dd className="text-lg">{company.legalName}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.form}</dt>
              <dd className="text-lg">{company.legalForm}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.seat}</dt>
              <dd className="text-lg">
                {line}
                <br />
                {dict.company.country}
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.contact}</dt>
              <dd className="text-lg">
                {company.phones.map((phone) => (
                  <span key={phone.tel} className="block">
                    <a className="link-inline" href={`tel:${phone.tel}`}>
                      {phone.display}
                    </a>
                  </span>
                ))}
                <a className="link-inline" href={`mailto:${company.emails.general}`}>
                  {company.emails.general}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.register}</dt>
              <dd className="text-lg">{company.register.number}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.court}</dt>
              <dd className="text-lg">{page.court}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.uid}</dt>
              <dd className="text-lg">{company.uid}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.gln}</dt>
              <dd className="text-lg">{company.gln}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.since}</dt>
              <dd className="text-lg">{company.legalFormSince}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.representative}</dt>
              <dd className="text-lg">{company.representative ?? page.representativeMissing}</dd>
            </div>
            {company.tradeAuthority ? (
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">{page.labels.authority}</dt>
                <dd className="text-lg">{company.tradeAuthority}</dd>
              </div>
            ) : null}
          </dl>

          <p>{fill(page.brand, vars)}</p>
          <p>{page.purpose}</p>
          <h2>{page.imagesTitle}</h2>
          <p>{fill(page.images, vars)}</p>
          <h2>{page.liabilityTitle}</h2>
          <p>{page.liability}</p>
        </Container>
      </article>
    </>
  );
}
