import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, relatedServices, services } from "@/data/services";
import { href, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/meta";
import { AdrMark } from "@/components/site/AdrMark";
import { ServiceJsonLd } from "@/components/site/JsonLd";
import { Crumbs } from "@/components/site/Crumbs";
import { Container, PageHero } from "@/components/site/Sections";

export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const service = getService(slug);
  if (!service) return { title: dict.servicePage.fallbackTitle };
  const copy = dict.services[service.slug];
  return pageMetadata(locale, `/leistungen/${service.slug}`, copy.title, copy.meta);
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const service = getService(slug);
  if (!service) notFound();
  const dict = getDictionary(locale);
  const copy = dict.services[service.slug];
  const related = relatedServices(service.slug);

  return (
    <>
      <ServiceJsonLd name={copy.title} description={copy.summary} path={href(locale, `/leistungen/${service.slug}`)} />
      <Crumbs locale={locale} path={`/leistungen/${service.slug}`} title={copy.title} />
      <PageHero
        eyebrow={dict.servicePage.eyebrow}
        title={copy.title}
        lead={copy.summary}
        image={service.image}
        imageAlt={copy.alt}
        imageClassName="object-center"
        mark={service.slug === "adr-gefahrguttransporte" ? <AdrMark /> : undefined}
      />
      <article className="py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h2 className="pt-6 font-serif text-3xl text-navy">{dict.servicePage.planningTitle}</h2>
            <p>{dict.servicePage.planning}</p>
            <Link href={href(locale, `/transportanfrage?leistung=${service.slug}`)} className="btn btn-primary mt-4">
              {dict.nav.inquiry}
            </Link>
          </div>
          <aside>
            <p className="text-xs tracking-[0.16em] text-muted uppercase">{dict.servicePage.more}</p>
            <ul className="mt-4 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link className="link-inline text-navy" href={href(locale, `/leistungen/${item.slug}`)}>
                    {dict.services[item.slug].title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </article>
    </>
  );
}
