import Link from "next/link";
import { company } from "@/data/company";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/meta";
import { FaqList } from "@/components/site/FaqList";
import { MapEmbed } from "@/components/site/MapEmbed";
import { Crumbs } from "@/components/site/Crumbs";
import { Container, PageHero } from "@/components/site/Sections";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/kontakt", dict.contact.metaTitle, dict.contact.metaDescription);
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const line = `${company.address.street}, ${company.address.postalCode} ${dict.company.city}`;

  return (
    <>
      <Crumbs locale={locale} path="/kontakt" title={dict.contact.title} />
      <PageHero
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.title}
        lead={dict.contact.lead}
        image="/images/anfrage-abend.webp"
        imageAlt={dict.contact.alt}
      />
      <section className="py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl text-navy">{dict.contact.reach}</h2>
            <address className="mt-8 space-y-6 not-italic">
              <div>
                <p className="text-xs tracking-[0.16em] text-muted uppercase">{dict.contact.phone}</p>
                <ul className="mt-2 space-y-1 text-xl">
                  {company.phones.map((phone) => (
                    <li key={phone.tel}>
                      <a className="link-inline" href={`tel:${phone.tel}`}>
                        {phone.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs tracking-[0.16em] text-muted uppercase">{dict.contact.general}</p>
                <a className="link-inline mt-2 inline-block text-xl" href={`mailto:${company.emails.general}`}>
                  {company.emails.general}
                </a>
              </div>
              <div>
                <p className="text-xs tracking-[0.16em] text-muted uppercase">{dict.contact.dispatch}</p>
                <a className="link-inline mt-2 inline-block text-xl" href={`mailto:${company.emails.dispatch}`}>
                  {company.emails.dispatch}
                </a>
              </div>
              <div>
                <p className="text-xs tracking-[0.16em] text-muted uppercase">{dict.contact.seat}</p>
                <p className="mt-2 text-xl text-navy">
                  {company.legalName}
                  <br />
                  {line}
                  <br />
                  {dict.company.country}
                </p>
              </div>
            </address>
            <Link href={href(locale, "/transportanfrage")} className="btn btn-primary mt-10">
              {dict.nav.inquiry}
            </Link>
          </div>
          <MapEmbed />
        </Container>
      </section>
      <section id="faq" className="bg-white py-20 md:py-28">
        <Container>
          <h2 className="font-serif text-[clamp(2.3rem,4vw,3.6rem)] text-navy">{dict.faqTitle}</h2>
          <div className="mt-8">
            <FaqList items={dict.faq} />
          </div>
        </Container>
      </section>
    </>
  );
}
