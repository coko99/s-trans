export const locales = ["de", "en", "sr"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function href(locale: Locale, path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function stripLocale(pathname: string) {
  const match = pathname.match(/^\/(de|en|sr)(?=\/|$)/);
  if (!match) return pathname || "/";
  return pathname.slice(match[0].length) || "/";
}

export function localeFromPathname(pathname: string): Locale {
  const match = pathname.match(/^\/(de|en|sr)(?=\/|$)/);
  return match ? (match[1] as Locale) : "de";
}

export function swapLocale(pathname: string, locale: Locale) {
  return href(locale, stripLocale(pathname));
}

export const htmlLang: Record<Locale, string> = {
  de: "de-AT",
  en: "en",
  sr: "sr-Latn",
};

export const ogLocale: Record<Locale, string> = {
  de: "de_AT",
  en: "en_GB",
  sr: "sr_RS",
};
