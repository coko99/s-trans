import Link from "next/link";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/meta";
import { Crumbs } from "@/components/site/Crumbs";
import { CtaBand, Container, PageHero } from "@/components/site/Sections";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/ueber-uns", dict.aboutPage.metaTitle, dict.aboutPage.metaDescription);
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const page = dict.aboutPage;

  return (
    <>
      <Crumbs locale={locale} path="/ueber-uns" title={page.title} />
      <PageHero eyebrow={page.eyebrow} title={page.title} image="/images/ueber-uns-strasse.webp" imageAlt={page.alt} />
      <section className="py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            <p>{page.p1}</p>
            <p>{page.p2}</p>
            <p>{page.p3}</p>
            <p>{page.p4}</p>
            <Link href={href(locale, "/transportanfrage")} className="btn btn-primary mt-4">
              {dict.nav.inquiry}
            </Link>
          </div>
          <div className="border border-line bg-white p-8">
            <p className="font-serif text-7xl leading-none text-navy">2007</p>
            <p className="mt-4 text-muted">{page.since}</p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container>
          <h2 className="font-serif text-[clamp(2.3rem,4vw,3.6rem)] text-navy">{page.valuesTitle}</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-2">
            {dict.values.map((value, index) => (
              <li key={value.title} className="border-t border-line pt-6">
                <p className="text-[0.68rem] tracking-[0.18em] text-brass">0{index + 1}</p>
                <h3 className="mt-2 text-2xl text-navy">{value.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{value.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2 className="font-serif text-4xl text-navy">{dict.galleryPage.title}</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">{dict.galleryPage.lead}</p>
          <Link href={href(locale, "/galerie")} className="btn btn-line-dark mt-8">
            {dict.nav.gallery}
          </Link>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
