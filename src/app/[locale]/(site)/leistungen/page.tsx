import Link from "next/link";
import { services } from "@/data/services";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/meta";
import { AdrMark } from "@/components/site/AdrMark";
import { Photo } from "@/components/site/Photo";
import { Crumbs } from "@/components/site/Crumbs";
import { CtaBand, Container, PageHero } from "@/components/site/Sections";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/leistungen", dict.servicesPage.metaTitle, dict.servicesPage.metaDescription);
}

export default async function LeistungenPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);

  return (
    <>
      <Crumbs locale={locale} path="/leistungen" title={dict.servicesPage.title} />
      <PageHero
        eyebrow={dict.servicesPage.eyebrow}
        title={dict.servicesPage.title}
        lead={dict.servicesPage.lead}
        image="/images/leistungen-hof.webp"
        imageAlt={dict.servicesPage.alt}
      />
      <section className="py-20 md:py-28">
        <Container className="space-y-20">
          {services.map((service, index) => (
            <article key={service.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div className={`relative aspect-[16/10] ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <Photo src={service.image} alt={dict.services[service.slug].alt} sizes="(max-width: 1024px) 100vw, 50vw" />
                {service.slug === "adr-gefahrguttransporte" ? (
                  <span className="absolute top-3 left-3 z-10">
                    <AdrMark />
                  </span>
                ) : null}
              </div>
              <div>
                <p className="text-[0.72rem] tracking-[0.18em] text-brass">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-serif text-4xl text-navy md:text-5xl">{dict.services[service.slug].title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{dict.services[service.slug].summary}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={href(locale, `/leistungen/${service.slug}`)} className="btn btn-line-dark">
                    {dict.servicesIntro.details}
                  </Link>
                  <Link href={href(locale, `/transportanfrage?leistung=${service.slug}`)} className="btn btn-primary">
                    {dict.nav.inquiry}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
