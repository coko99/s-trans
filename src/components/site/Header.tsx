"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { company } from "@/data/company";
import { href, stripLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { Logo } from "@/components/site/Logo";
import { LocaleSwitcher } from "@/components/site/LocaleSwitcher";

function isActive(pathname: string, path: string) {
  const current = stripLocale(pathname);
  if (path === "/") return current === "/";
  return current === path || current.startsWith(`${path}/`);
}

export function Header() {
  const pathname = usePathname();
  const { locale, dict } = useI18n();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;
  const items = [
    { href: "/", label: dict.nav.home },
    { href: "/ueber-uns", label: dict.nav.about },
    { href: "/leistungen", label: dict.nav.services },
    { href: "/fuhrpark", label: dict.nav.fleet },
    { href: "/galerie", label: dict.nav.gallery },
    { href: "/kontakt", label: dict.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="sticky top-0 z-50">
        <div className="bg-anthracite/90 text-[0.75rem] text-white/75 backdrop-blur-xl">
          <div className="mx-auto flex h-9 w-full max-w-[76rem] items-center justify-between gap-4 px-5 md:px-8">
            <LocaleSwitcher />
            <div className="flex items-center gap-4">
              <a className="hover:text-white" href={`tel:${company.phones[0].tel}`}>
                {company.phones[0].display}
              </a>
              <a className="hidden hover:text-white sm:inline" href={`tel:${company.phones[1].tel}`}>
                {company.phones[1].display}
              </a>
              <a className="hidden hover:text-white lg:inline" href={`mailto:${company.emails.general}`}>
                {company.emails.general}
              </a>
            </div>
          </div>
        </div>
        <header className="px-3 py-3 md:px-5">
          <div className={`nav-glass mx-auto flex h-16 w-full max-w-[76rem] items-center justify-between gap-4 px-3 md:px-4 ${scrolled ? "is-scrolled" : ""}`}>
            <Link href={href(locale, "/")} aria-label={dict.nav.homeAria}>
              <Logo since={dict.nav.since} />
            </Link>
            <nav className="hidden items-center gap-7 lg:flex" aria-label={dict.nav.main}>
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={href(locale, item.href)}
                  className={`nav-link text-[0.95rem] ${isActive(pathname, item.href) ? "is-active" : ""}`}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link href={href(locale, "/transportanfrage")} className="btn btn-primary h-10 px-3 text-[0.78rem] sm:px-4 sm:text-[0.88rem]">
                {dict.nav.inquiry}
              </Link>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/70 bg-white/50 lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpenPath(open ? null : pathname)}
              >
                <span className="sr-only">{open ? dict.nav.closeMenu : dict.nav.openMenu}</span>
                <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
                  <span className="h-px w-full bg-navy" />
                  <span className="h-px w-full bg-navy" />
                  <span className="h-px w-full bg-navy" />
                </span>
              </button>
            </div>
          </div>
        </header>
      </div>
      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-[60] flex flex-col bg-navy text-white lg:hidden">
          <div className="flex h-16 items-center justify-between px-5">
            <Logo tone="light" since={dict.nav.since} />
            <button type="button" className="h-11 px-3" onClick={() => setOpenPath(null)}>
              {dict.nav.close}
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-2 px-6" aria-label={dict.nav.mobile}>
            {items.map((item) => (
              <Link key={item.href} href={href(locale, item.href)} className="font-serif text-4xl">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-3 px-6 pb-8 text-white/80">
            <LocaleSwitcher path={stripLocale(pathname)} />
            {company.phones.map((phone) => (
              <a key={phone.tel} className="block text-lg text-white" href={`tel:${phone.tel}`}>
                {phone.display}
              </a>
            ))}
            <a className="block" href={`mailto:${company.emails.general}`}>
              {company.emails.general}
            </a>
            <Link href={href(locale, "/transportanfrage")} className="btn btn-light mt-4">
              {dict.nav.inquiry}
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
