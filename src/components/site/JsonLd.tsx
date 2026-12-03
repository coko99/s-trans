import { company, siteUrl } from "@/data/company";
import { services } from "@/data/services";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function OrganizationJsonLd({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Organization"],
    "@id": `${siteUrl}/#organization`,
    name: company.legalName,
    alternateName: company.brand,
    description: dict.company.description,
    url: `${siteUrl}${href(locale, "/")}`,
    image: `${siteUrl}/og.jpg`,
    telephone: company.phones.map((phone) => phone.tel),
    email: company.emails.general,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: company.phones[0]?.tel,
        email: company.emails.general,
        areaServed: "AT",
        availableLanguage: ["German", "English", "Serbian"],
      },
      {
        "@type": "ContactPoint",
        contactType: "dispatch",
        telephone: company.phones[1]?.tel,
        email: company.emails.dispatch,
        areaServed: "AT",
        availableLanguage: ["German", "English", "Serbian"],
      },
    ],
    foundingDate: "2007-04-12",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressCountry: company.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.map.lat,
      longitude: company.map.lon,
    },
    vatID: company.uid,
    areaServed: dict.company.areaServed,
    knowsAbout: services.map((service) => dict.services[service.slug].title),
    identifier: [
      { "@type": "PropertyValue", name: "Firmenbuchnummer", value: company.register.number },
      { "@type": "PropertyValue", name: "UID", value: company.uid },
      { "@type": "PropertyValue", name: "GLN", value: company.gln },
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: company.brand,
    url: siteUrl,
    inLanguage: ["de-AT", "en", "sr-Latn"],
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  );
}

export function BreadcrumbJsonLd({ items }: { items: readonly { name: string; path: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${siteUrl}${item.path}`,
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FaqJsonLd({ items }: { items: readonly { question: string; answer: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function ServiceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteUrl}${path}`,
    provider: {
      "@type": "LocalBusiness",
      name: company.legalName,
      address: `${company.address.street}, ${company.address.postalCode} ${company.address.city}`,
    },
    areaServed: ["AT", "EU"],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}