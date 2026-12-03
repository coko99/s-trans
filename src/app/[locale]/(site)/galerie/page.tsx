import { galleryPhotos } from "@/data/gallery";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/meta";
import { Photo } from "@/components/site/Photo";
import { Crumbs } from "@/components/site/Crumbs";
import { Container, PageHero } from "@/components/site/Sections";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/galerie", dict.galleryPage.metaTitle, dict.galleryPage.metaDescription);
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const page = dict.galleryPage;

  return (
    <>
      <Crumbs locale={locale} path="/galerie" title={page.title} />
      <PageHero eyebrow={page.eyebrow} title={page.title} lead={page.lead} image="/images/galerie/fuhrpark-reihe.webp" imageAlt={page.alt} imageClassName="object-[50%_42%]" />
      <section className="py-20 md:py-28">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo) => (
              <li key={photo.src} className="relative aspect-[4/3]">
                <Photo src={photo.src} alt={dict.gallery[photo.alt]} kind="eigen" sizes="(max-width: 640px) 100vw, 33vw" />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
