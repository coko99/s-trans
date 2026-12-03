export const services = [
  { slug: "nationale-transporte", image: "/images/leistungen/national.webp" },
  { slug: "internationale-transporte", image: "/images/leistungen/international.webp" },
  { slug: "stueckguttransporte", image: "/images/leistungen/stueckgut.webp" },
  { slug: "teilladungen", image: "/images/leistungen/teilladung.webp" },
  { slug: "express-und-sonderfahrten", image: "/images/leistungen/express.webp" },
  { slug: "wab-und-containertransporte", image: "/images/leistungen/wab.webp" },
  { slug: "kuehltransporte", image: "/images/leistungen/kuehl.webp" },
  { slug: "adr-gefahrguttransporte", image: "/images/leistungen/adr.webp" },
  { slug: "transporte-fuer-privat-und-geschaeftskunden", image: "/images/leistungen/privat.webp" },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function relatedServices(slug: string) {
  return services.filter((service) => service.slug !== slug).slice(0, 3);
}

export const transportTypeSlugs = services
  .filter((service) => service.slug !== "transporte-fuer-privat-und-geschaeftskunden")
  .map((service) => service.slug);
