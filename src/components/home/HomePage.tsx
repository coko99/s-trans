import Link from "next/link";
import { services } from "@/data/services";
import { vehicles } from "@/data/fleet";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { AdrMark } from "@/components/site/AdrMark";
import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { FaqList } from "@/components/site/FaqList";
import { FaqJsonLd } from "@/components/site/JsonLd";
import { CtaBand, Container, SectionHeading } from "@/components/site/Sections";

export function HomePage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <FaqJsonLd items={dict.faq} />
      <section className="relative flex min-h-[calc(100svh-7.25rem)] items-end bg-navy text-white">
        <Photo
          src="/images/hero-alpen-autobahn.webp"
          alt={dict.hero.alt}
          priority
          sizes="100vw"
          className="absolute inset-0"
          imageClassName="max-md:object-[100%_45%] md:object-[72%_center]"
          label="tr"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/35 via-navy/10 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy/40 to-transparent" />
        <Container className="relative z-10 pt-[46vh] pb-28 md:pt-16 md:pb-32">
          <div className="glass-dark max-w-3xl p-7 md:p-10">
            <p className="eyebrow eyebrow-light">{dict.hero.eyebrow}</p>
            <h1 className="mt-6 font-serif text-[clamp(3rem,6vw,5.6rem)] leading-[0.98]">
              {dict.hero.titleBefore} <em className="italic">{dict.hero.titleEm}</em> {dict.hero.titleAfter}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{dict.hero.lead}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href={href(locale, "/transportanfrage")} className="btn btn-light">
                {dict.nav.inquiry}
              </Link>
              <Link href={href(locale, "/leistungen")} className="btn btn-line">
                {dict.hero.services}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <div className="relative z-20 -mt-16">
        <Container>
          <ul className="glass grid grid-cols-2 lg:grid-cols-4">
            {dict.highlights.map((item, index) => (
              <li key={item} className="border-line px-5 py-6 md:px-7 [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
                <span className="text-[0.68rem] tracking-[0.18em] text-brass">0{index + 1}</span>
                <p className="mt-2 text-lg leading-snug text-navy md:text-xl">{item}</p>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Reveal>
        <section className="py-24 md:py-32">
          <Container>
            <SectionHeading eyebrow={dict.servicesIntro.eyebrow} title={dict.servicesIntro.title} text={dict.servicesIntro.text} />
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => (
                <li key={service.slug} className="glass group overflow-hidden">
                  <Link href={href(locale, `/leistungen/${service.slug}`)} className="block h-full">
                    <div className="relative aspect-[5/4]">
                      <Photo src={service.image} alt={dict.services[service.slug].alt} sizes="(max-width: 640px) 100vw, 25vw" />
                      {service.slug === "adr-gefahrguttransporte" ? (
                        <span className="absolute top-3 left-3 z-10">
                          <AdrMark />
                        </span>
                      ) : null}
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl text-navy">{dict.services[service.slug].title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{dict.services[service.slug].summary}</p>
                      <span className="mt-5 inline-block text-sm text-navy">{dict.servicesIntro.details}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-white py-24 md:py-32">
          <Container className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow={dict.aboutHome.eyebrow} title={dict.aboutHome.title} />
              <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed text-muted">
                <p>{dict.aboutHome.p1}</p>
                <p>{dict.aboutHome.p2}</p>
              </div>
              <Link href={href(locale, "/ueber-uns")} className="btn btn-line-dark mt-8">
                {dict.aboutHome.more}
              </Link>
            </div>
            <div className="relative">
              <p className="font-serif text-[7rem] leading-none text-navy/10 md:text-[9rem]">2007</p>
              <div className="media-frame relative -mt-16 aspect-[4/5] md:-mt-24">
                <Photo src="/images/ueber-uns-strasse.webp" alt={dict.aboutHome.alt} sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section className="py-24 md:py-32">
          <Container>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading eyebrow={dict.fleetHome.eyebrow} title={dict.fleetHome.title} />
              <div className="flex flex-wrap gap-3">
                <Link href={href(locale, "/galerie")} className="btn btn-line-dark">
                  {dict.fleetHome.gallery}
                </Link>
                <Link href={href(locale, "/fuhrpark")} className="btn btn-line-dark">
                  {dict.fleetHome.all}
                </Link>
              </div>
            </div>
            <ul className="mt-12 grid gap-5 lg:grid-cols-3">
              {vehicles.filter((vehicle) => vehicle.id === "solo" || vehicle.id === "curtain" || vehicle.id === "drawbar").map((vehicle) => (
                <li key={vehicle.id} className="glass overflow-hidden">
                  <Link href={href(locale, "/fuhrpark")} className="group block h-full">
                    <div className="relative aspect-[4/3]">
                      <Photo src={vehicle.image} alt={dict.vehicles[vehicle.id].alt} sizes="(max-width: 1024px) 100vw, 33vw" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-2xl text-navy">{dict.vehicles[vehicle.id].title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{dict.vehicles[vehicle.id].text}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section className="relative overflow-hidden bg-white py-24 md:py-32">
          <svg className="pointer-events-none absolute inset-0 h-full w-full text-navy/[0.06]" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-20 300 C 180 280, 280 120, 520 150 S 860 250, 1240 70" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M-20 324 C 200 300, 300 150, 540 176 S 880 270, 1240 100" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
          <Container className="relative">
            <SectionHeading eyebrow={dict.reasonsIntro.eyebrow} title={dict.reasonsIntro.title} />
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {dict.reasons.map((reason, index) => (
                <li key={reason.title} className="glass p-6">
                  <p className="text-[0.68rem] tracking-[0.18em] text-brass">0{index + 1}</p>
                  <h3 className="mt-2 text-2xl text-navy">{reason.title}</h3>
                  <p className="mt-2 max-w-md text-muted">{reason.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section className="py-24 md:py-32">
          <Container>
            <SectionHeading eyebrow={dict.stepsIntro.eyebrow} title={dict.stepsIntro.title} />
            <ol className="relative mt-14 grid gap-10 lg:grid-cols-3">
              <span className="absolute top-8 right-0 left-0 hidden h-px bg-brass/40 lg:block" aria-hidden="true" />
              {dict.steps.map((step, index) => (
                <li key={step.title} className="glass relative p-6">
                  <p className="font-serif text-6xl text-navy/15">0{index + 1}</p>
                  <h3 className="mt-2 text-2xl text-navy">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      </Reveal>

      <Reveal>
        <section id="faq" className="bg-white py-24 md:py-32">
          <Container>
            <SectionHeading eyebrow="FAQ" title={dict.faqTitle} />
            <div className="glass mt-10 p-3 md:p-6">
              <FaqList items={dict.faq} />
            </div>
          </Container>
        </section>
      </Reveal>

      <CtaBand />
    </>
  );
}
