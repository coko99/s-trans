import { href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";

export function Crumbs({ locale, path, title }: { locale: Locale; path: string; title: string }) {
  const dict = getDictionary(locale);
  const items = [{ name: dict.nav.home, path: href(locale, "/") }];
  if (path.startsWith("/leistungen/")) {
    items.push({ name: dict.nav.services, path: href(locale, "/leistungen") });
  }
  items.push({ name: title, path: href(locale, path) });
  return <BreadcrumbJsonLd items={items} />;
}
