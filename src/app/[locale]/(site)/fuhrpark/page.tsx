import Link from "next/link";
import { loadingOptions, ownFleetPhotos, vehicles } from "@/data/fleet";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/meta";
import { Photo } from "@/components/site/Photo";
import { Crumbs } from "@/components/site/Crumbs";
import { CtaBand, Container, PageHero, SectionHeading } from "@/components/site/Sections";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/fuhrpark", dict.fleetPage.metaTitle, dict.fleetPage.metaDescription);
}

export default async function FuhrparkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const page = dict.fleetPage;

  return (
    <>
      <Crumbs locale={locale} path="/fuhrpark" title={page.title} />
      <PageHero eyebrow={page.eyebrow} title={page.title} lead={page.lead} image="/images/leistungen-hof.webp" imageAlt={page.alt} />

      <section className="py-20 md:py-28">
        <Container className="space-y-16">
          {vehicles.map((vehicle) => (
            <article key={vehicle.id} className="grid items-center gap-8 border-t border-line pt-12 lg:grid-cols-2">
              <div className="relative aspect-[16/10]">
                <Photo src={vehicle.image} alt={dict.vehicles[vehicle.id].alt} sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div>
                <h2 className="font-serif text-4xl text-navy">{dict.vehicles[vehicle.id].title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{dict.vehicles[vehicle.id].text}</p>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow={page.loadingEyebrow} title={page.loadingTitle} text={page.loadingText} />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {loadingOptions.map((option) => (
              <li key={option.id} className="glass overflow-hidden">
                {"image" in option ? (
                  <div className="relative aspect-[4/3]">
                    <Photo src={option.image} alt={dict.loading[option.id].alt ?? option.id} sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                ) : null}
                <div className="p-8">
                  <h3 className="text-2xl text-navy">{dict.loading[option.id].title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{dict.loading[option.id].text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href={href(locale, "/transportanfrage")} className="btn btn-primary mt-10">
            {dict.nav.inquiry}
          </Link>
        </Container>
      </section>

      {ownFleetPhotos.length > 0 ? (
        <section className="py-20">
          <Container>
            <SectionHeading eyebrow={page.ownEyebrow} title={page.ownTitle} />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {ownFleetPhotos.map((photo) => (
                <li key={photo.src} className="relative aspect-[4/3]">
                  <Photo src={photo.src} alt={photo.alt} kind={photo.kind} sizes="(max-width: 640px) 100vw, 50vw" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow={page.galleryEyebrow} title={page.galleryTitle} text={page.galleryText} />
          <Link href={href(locale, "/galerie")} className="btn btn-line-dark mt-10">
            {dict.fleetHome.gallery}
          </Link>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
