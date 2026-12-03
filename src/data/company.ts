/**
 * Zentrale Unternehmensdaten.
 * Kontaktdaten, Anschrift und Registerangaben nur hier pflegen.
 * Nicht belegte Felder bleiben null und werden im Impressum als offen markiert.
 */

export const company = {
  brand: "S-TRANSPORT",
  legalName: "S-TRANSPORT KG",
  legalForm: "Kommanditgesellschaft (KG)",
  slogan: "S-TRANSPORT – Ihr zuverlässiger Transportpartner seit 2007.",
  foundedYear: 2007,
  legalFormSince: "12.04.2007",
  description:
    "Familiengeführtes Transportunternehmen für nationale und internationale Transporte, einschließlich Gefahrgut (ADR). Seit 2007, mit Sitz in Wien.",
  address: {
    street: "Krottenbachstraße 106/1/3",
    postalCode: "1190",
    city: "Wien",
    country: "Österreich",
    countryCode: "AT",
  },
  register: {
    number: "FN 292281 a",
    court: "Handelsgericht Wien",
  },
  uid: "ATU63995047",
  gln: "9110017090305",
  wkoListed: true,
  representative: null as string | null,
  tradeAuthority: null as string | null,
  phones: [
    { display: "+43 699 10273784", tel: "+4369910273784" },
    { display: "+43 650 2433579", tel: "+436502433579" },
  ],
  emails: {
    general: "s-trans@hotmail.com",
    dispatch: "dispo.s-trans@hotmail.com",
  },
  map: {
    lat: 48.2433729,
    lon: 16.3284756,
    embedSrc:
      "https://www.openstreetmap.org/export/embed.html?bbox=16.31848,48.23837,16.33848,48.24837&layer=mapnik&marker=48.2433729,16.3284756",
    externalHref:
      "https://www.openstreetmap.org/?mlat=48.2433729&mlon=16.3284756#map=17/48.2433729/16.3284756",
  },
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.s-trans.at"
).replace(/\/$/, "");

export const addressLine = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;

export const navigation = [
  { href: "/", label: "Startseite" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/fuhrpark", label: "Fuhrpark" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const inquiryPath = "/transportanfrage";

export function inquiryHref(slug?: string) {
  return slug ? `${inquiryPath}?leistung=${slug}` : inquiryPath;
}

export const keywords = [
  "Transportunternehmen Österreich",
  "Transportunternehmen Wien",
  "Nationale Transporte Österreich",
  "Internationale Transporte",
  "Stückguttransport",
  "Teilladung Transport",
  "Express Transport Österreich",
  "Sonderfahrten",
  "WAB Transport",
  "Kühltransport",
  "Transport mit Ladebordwand",
];

export const legalGaps = [
  company.representative
    ? null
    : "Name der vertretungsbefugten Person (Komplementär)",
  company.tradeAuthority
    ? null
    : "Zuständige Gewerbebehörde, falls sie im Impressum angeführt werden soll",
].filter((item): item is string => Boolean(item));
