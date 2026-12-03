import { company } from "@/data/company";
import { transportTypeSlugs } from "@/data/services";
import { de } from "@/i18n/de";
import type { Locale } from "@/i18n/config";
import type { ServiceSlug } from "@/i18n/types";

export type CustomerType = "privat" | "geschaeft";

export type Inquiry = {
  customerType: CustomerType;
  company: string;
  name: string;
  email: string;
  phone: string;
  pickup: string;
  delivery: string;
  date: string;
  transportType: string;
  pieces: string;
  weight: string;
  dimensions: string;
  requirements: string;
  message: string;
  express: boolean;
  cooling: boolean;
  tailLift: boolean;
  sideLoading: boolean;
  topLoading: boolean;
};

export type InquiryPayload = Inquiry & {
  website: string;
  startedAt: number;
};

export type FieldErrors = Partial<Record<keyof Inquiry, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, max);
}

function line(value: unknown, max: number) {
  return text(value, max).replace(/[\r\n]+/g, " ");
}

function flag(value: unknown) {
  return value === true || value === "true" || value === "on" || value === "1";
}

function viennaToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Vienna",
  }).format(new Date());
}

export function validateInquiry(
  input: unknown,
): { ok: true; value: Inquiry } | { ok: false; fields: FieldErrors; rejected?: boolean } {
  if (!input || typeof input !== "object") {
    return { ok: false, fields: { name: "unreadable" } };
  }

  const raw = input as Record<string, unknown>;
  if (line(raw.website, 200)) {
    return { ok: false, fields: {}, rejected: true };
  }

  const value: Inquiry = {
    customerType: raw.customerType === "geschaeft" ? "geschaeft" : raw.customerType === "privat" ? "privat" : "privat",
    company: line(raw.company, 160),
    name: line(raw.name, 120),
    email: line(raw.email, 160),
    phone: line(raw.phone, 40),
    pickup: line(raw.pickup, 160),
    delivery: line(raw.delivery, 160),
    date: line(raw.date, 10),
    transportType: line(raw.transportType, 80),
    pieces: line(raw.pieces, 40),
    weight: line(raw.weight, 40),
    dimensions: line(raw.dimensions, 120),
    requirements: text(raw.requirements, 500),
    message: text(raw.message, 2000),
    express: flag(raw.express),
    cooling: flag(raw.cooling),
    tailLift: flag(raw.tailLift),
    sideLoading: flag(raw.sideLoading),
    topLoading: flag(raw.topLoading),
  };

  if (raw.customerType !== "privat" && raw.customerType !== "geschaeft") {
    value.customerType = "privat";
  }

  const fields: FieldErrors = {};

  if (raw.customerType !== "privat" && raw.customerType !== "geschaeft") {
    fields.customerType = "customerType";
  }
  if (value.customerType === "geschaeft" && value.company.length < 2) {
    fields.company = "company";
  }
  if (value.name.length < 3) {
    fields.name = "name";
  }
  if (!emailPattern.test(value.email)) {
    fields.email = "email";
  }
  if (value.phone.replace(/\D/g, "").length < 6) {
    fields.phone = "phone";
  }
  if (value.pickup.length < 2) {
    fields.pickup = "pickup";
  }
  if (value.delivery.length < 2) {
    fields.delivery = "delivery";
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value.date) || value.date < viennaToday()) {
    fields.date = "date";
  }
  if (!(transportTypeSlugs as readonly string[]).includes(value.transportType)) {
    fields.transportType = "transportType";
  }

  const links = (value.message.match(/https?:\/\//gi) || []).length;
  if (links > 3) {
    return { ok: false, fields: {}, rejected: true };
  }

  if (Object.keys(fields).length) {
    return { ok: false, fields };
  }

  const startedAt = Number(raw.startedAt);
  const elapsed = Date.now() - startedAt;
  if (!Number.isFinite(startedAt) || elapsed < 2500 || elapsed > 1000 * 60 * 60 * 24) {
    return { ok: false, fields: {}, rejected: true };
  }

  return { ok: true, value };
}

function yesNo(value: boolean) {
  return value ? "Ja" : "Nein";
}

export function formatDateDe(iso: string) {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${day}.${month}.${year}`;
}

function serviceTitle(slug: string) {
  if (slug in de.services) return de.services[slug as ServiceSlug].title;
  return slug;
}

function languageName(locale: Locale) {
  if (locale === "en") return "English";
  if (locale === "sr") return "Srpski";
  return "Deutsch";
}

export function formatInquiryText(inquiry: Inquiry, locale: Locale = "de") {
  return [
    "Neue Transportanfrage über die Website von S-TRANSPORT",
    `Sprache der Website: ${languageName(locale)}`,
    "",
    `Kundentyp: ${inquiry.customerType === "geschaeft" ? "Geschäftskunde" : "Privatkunde"}`,
    `Firmenname: ${inquiry.company || "–"}`,
    `Name: ${inquiry.name}`,
    `E-Mail: ${inquiry.email}`,
    `Telefon: ${inquiry.phone}`,
    "",
    `Abholort: ${inquiry.pickup}`,
    `Lieferort: ${inquiry.delivery}`,
    `Gewünschtes Abholdatum: ${formatDateDe(inquiry.date)}`,
    `Transportart: ${serviceTitle(inquiry.transportType)}`,
    "",
    `Anzahl der Packstücke / Paletten: ${inquiry.pieces || "–"}`,
    `Gewicht: ${inquiry.weight || "–"}`,
    `Abmessungen: ${inquiry.dimensions || "–"}`,
    "",
    "Optionen:",
    `- Expressfahrt: ${yesNo(inquiry.express)}`,
    `- Kühltransport: ${yesNo(inquiry.cooling)}`,
    `- Ladebordwand erforderlich: ${yesNo(inquiry.tailLift)}`,
    `- Seitliche Beladung erforderlich: ${yesNo(inquiry.sideLoading)}`,
    `- Beladung von oben erforderlich: ${yesNo(inquiry.topLoading)}`,
    "",
    "Besondere Anforderungen:",
    inquiry.requirements || "–",
    "",
    "Nachricht:",
    inquiry.message || "–",
  ].join("\n");
}

export function inquiryMailto(inquiry: Inquiry, locale: Locale = "de") {
  const subject = encodeURIComponent("Transportanfrage");
  const body = encodeURIComponent(formatInquiryText(inquiry, locale).slice(0, 1800));
  return `mailto:${company.emails.dispatch}?subject=${subject}&body=${body}`;
}

function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatInquiryHtml(inquiry: Inquiry, locale: Locale = "de") {
  const row = (label: string, content: string) =>
    `<tr><td style="padding:8px 12px 8px 0;color:#5c6570;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:8px 0">${esc(content)}</td></tr>`;

  return `<!doctype html><html><body style="margin:0;background:#f3f1eb;font-family:Arial,sans-serif;color:#14181e">
  <div style="max-width:640px;margin:0 auto;padding:24px">
    <div style="background:#08111c;color:#f7f6f3;padding:20px 24px">
      <div style="letter-spacing:0.16em;font-size:12px">S-TRANSPORT</div>
      <h1 style="font-size:22px;font-weight:500;margin:8px 0 0">Neue Transportanfrage</h1>
      <p style="margin:8px 0 0;font-size:13px;opacity:.75">Sprache der Website: ${languageName(locale)}</p>
    </div>
    <div style="background:#fff;padding:8px 24px 24px">
      <table style="width:100%;border-collapse:collapse;font-size:15px">
        ${row("Kundentyp", inquiry.customerType === "geschaeft" ? "Geschäftskunde" : "Privatkunde")}
        ${row("Firmenname", inquiry.company || "–")}
        ${row("Name", inquiry.name)}
        ${row("E-Mail", inquiry.email)}
        ${row("Telefon", inquiry.phone)}
        ${row("Abholort", inquiry.pickup)}
        ${row("Lieferort", inquiry.delivery)}
        ${row("Abholdatum", formatDateDe(inquiry.date))}
        ${row("Transportart", serviceTitle(inquiry.transportType))}
        ${row("Packstücke / Paletten", inquiry.pieces || "–")}
        ${row("Gewicht", inquiry.weight || "–")}
        ${row("Abmessungen", inquiry.dimensions || "–")}
        ${row("Expressfahrt", yesNo(inquiry.express))}
        ${row("Kühltransport", yesNo(inquiry.cooling))}
        ${row("Ladebordwand", yesNo(inquiry.tailLift))}
        ${row("Seitliche Beladung", yesNo(inquiry.sideLoading))}
        ${row("Beladung von oben", yesNo(inquiry.topLoading))}
      </table>
      <h2 style="font-size:16px;margin:20px 0 8px">Besondere Anforderungen</h2>
      <p style="white-space:pre-wrap;margin:0">${esc(inquiry.requirements || "–")}</p>
      <h2 style="font-size:16px;margin:20px 0 8px">Nachricht</h2>
      <p style="white-space:pre-wrap;margin:0">${esc(inquiry.message || "–")}</p>
    </div>
  </div>
</body></html>`;
}
