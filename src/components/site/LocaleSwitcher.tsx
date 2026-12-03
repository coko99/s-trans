"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, htmlLang, locales, stripLocale, swapLocale, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";

export function LocaleSwitcher({ path, tone = "light" }: { path?: string; tone?: "light" | "dark" }) {
  const pathname = usePathname();
  const { locale, dict } = useI18n();
  const current = path ?? stripLocale(pathname);
  const onGate = pathname === "/zugang";
  const idle = tone === "light" ? "text-white/45 hover:text-white" : "text-navy/40 hover:text-navy";
  const active = tone === "light" ? "text-white" : "text-navy";

  return (
    <nav aria-label={dict.languageLabel} className="flex items-center gap-2 text-[0.72rem] tracking-[0.14em]">
      {locales.map((code) => {
        const target = onGate ? `/zugang?next=${encodeURIComponent(href(code, current))}` : swapLocale(pathname, code);
        return (
          <Link
            key={code}
            href={target}
            hrefLang={htmlLang[code]}
            lang={htmlLang[code]}
            aria-current={code === locale ? "true" : undefined}
            className={code === locale ? active : idle}
          >
            {code.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}

export function localePath(locale: Locale, path: string) {
  return href(locale, path);
}
