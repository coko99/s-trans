import Link from "next/link";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { Logo } from "@/components/site/Logo";
import { Year } from "@/components/site/Year";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = [
    { href: "/", label: dict.nav.home },
    { href: "/ueber-uns", label: dict.nav.about },
    { href: "/leistungen", label: dict.nav.services },
    { href: "/fuhrpark", label: dict.nav.fleet },
    { href: "/galerie", label: dict.nav.gallery },
    { href: "/kontakt", label: dict.nav.contact },
  ];

  return (
    <footer className="bg-anthracite text-white/75">
      <div className="mx-auto grid w-full max-w-[76rem] gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Logo tone="light" since={dict.nav.since} />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{dict.company.description}</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.16em] text-white/50 uppercase">{dict.footer.navigation}</p>
          <ul className="mt-4 space-y-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white" href={href(locale, item.href)}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="hover:text-white" href={href(locale, "/transportanfrage")}>
                {dict.nav.inquiry}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.16em] text-white/50 uppercase">{dict.footer.services}</p>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="hover:text-white" href={href(locale, `/leistungen/${service.slug}`)}>
                  {dict.services[service.slug].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.16em] text-white/50 uppercase">{dict.footer.contact}</p>
          <ul className="mt-4 space-y-2">
            {company.phones.map((phone) => (
              <li key={phone.tel}>
                <a className="hover:text-white" href={`tel:${phone.tel}`}>
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a className="hover:text-white" href={`mailto:${company.emails.general}`}>
                {company.emails.general}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={`mailto:${company.emails.dispatch}`}>
                {company.emails.dispatch}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[76rem] flex-col gap-3 px-5 py-5 text-sm md:flex-row md:items-center md:justify-between md:px-8">
          <p>{dict.company.slogan}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="hover:text-white" href={href(locale, "/impressum")}>
              {dict.footer.imprint}
            </Link>
            <Link className="hover:text-white" href={href(locale, "/datenschutz")}>
              {dict.footer.privacy}
            </Link>
            <Link className="hover:text-white" href={`${href(locale, "/kontakt")}#faq`}>
              {dict.footer.faq}
            </Link>
            <p>
              © <Year /> {company.legalName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
