"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { company } from "@/data/company";
import { transportTypeSlugs } from "@/data/services";
import { href } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import type { FormErrorCode } from "@/i18n/types";
import { inquiryMailto, type Inquiry } from "@/lib/inquiry";

type Fields = Partial<Record<string, string>>;

const empty: Inquiry = {
  customerType: "privat",
  company: "",
  name: "",
  email: "",
  phone: "",
  pickup: "",
  delivery: "",
  date: "",
  transportType: "",
  pieces: "",
  weight: "",
  dimensions: "",
  requirements: "",
  message: "",
  express: false,
  cooling: false,
  tailLift: false,
  sideLoading: false,
  topLoading: false,
};

export function TransportForm({ initialTransport = "" }: { initialTransport?: string }) {
  const { locale, dict } = useI18n();
  const copy = dict.form;
  const options = transportTypeSlugs.map((slug) => ({ slug, title: dict.services[slug].title }));
  const [values, setValues] = useState<Inquiry>({
    ...empty,
    transportType: (transportTypeSlugs as readonly string[]).includes(initialTransport) ? initialTransport : "",
  });
  const [customerChosen, setCustomerChosen] = useState(false);
  const [errors, setErrors] = useState<Fields>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const busy = useRef(false);
  const [message, setMessage] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const [minDate, setMinDate] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    const id = window.setTimeout(() => {
      setStartedAt(Date.now());
      setMinDate(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Vienna" }).format(new Date()));
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  function textFor(code?: string) {
    if (!code) return "";
    return code in copy.errors ? copy.errors[code as FormErrorCode] : code;
  }

  function update<K extends keyof Inquiry>(key: K, value: Inquiry[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setStatus("sending");
    setMessage("");
    setErrors({});

    try {
      const response = await fetch("/api/transportanfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          customerType: customerChosen ? values.customerType : "",
          website,
          startedAt,
          locale,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string; fields?: Fields };

      if (data.ok) {
        setStatus("sent");
        setMessage(copy.sentBody);
        return;
      }

      busy.current = false;
      setStatus("error");
      setErrors(data.fields || {});
      setMessage(textFor(data.error) || copy.errors.connection);
    } catch {
      busy.current = false;
      setStatus("error");
      setMessage(copy.errors.connection);
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-line bg-white p-8 md:p-10" role="status">
        <p className="eyebrow">{copy.sentEyebrow}</p>
        <h2 className="mt-3 font-serif text-4xl text-navy">{copy.sentTitle}</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">{message}</p>
        <p className="mt-6 text-sm text-muted">
          {copy.sentFollow}{" "}
          <a className="link-inline" href={`mailto:${company.emails.dispatch}`}>
            {company.emails.dispatch}
          </a>{" "}
          {copy.sentOr}{" "}
          <a className="link-inline" href={`tel:${company.phones[0].tel}`}>
            {company.phones[0].display}
          </a>
          .
        </p>
      </div>
    );
  }

  const mailto = inquiryMailto(values, locale);

  return (
    <form className="glass p-6 md:p-10" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
      </div>

      {status === "error" ? (
        <div className="mb-8 border border-danger/30 bg-[#faf4f3] px-4 py-3 text-danger" role="alert">
          <p>{message}</p>
          <a className="link-inline mt-2 inline-block" href={mailto}>
            {copy.emailFallback}
          </a>
        </div>
      ) : null}

      <fieldset>
        <legend className="font-serif text-3xl text-navy">{copy.customer}</legend>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {(
            [
              ["privat", copy.private],
              ["geschaeft", copy.business],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className={`choice ${customerChosen && values.customerType === value ? "is-on" : ""}`}>
              <input
                className="sr-only"
                type="radio"
                name="customerType"
                value={value}
                checked={customerChosen && values.customerType === value}
                onChange={() => {
                  setCustomerChosen(true);
                  update("customerType", value);
                }}
              />
              {label}
            </label>
          ))}
        </div>
        {errors.customerType ? <p className="field-error mt-2">{textFor(errors.customerType)}</p> : null}

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <label className={`field md:col-span-2 ${errors.company ? "is-invalid" : ""}`}>
            <span className="field-label">{copy.company}</span>
            <input value={values.company} onChange={(event) => update("company", event.target.value)} autoComplete="organization" aria-invalid={errors.company ? true : undefined} />
            {errors.company ? <span className="field-error">{textFor(errors.company)}</span> : <span className="text-sm text-muted">{copy.companyHint}</span>}
          </label>
          <label className={`field ${errors.name ? "is-invalid" : ""}`}>
            <span className="field-label">{copy.name}</span>
            <input value={values.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" required aria-invalid={errors.name ? true : undefined} />
            {errors.name ? <span className="field-error">{textFor(errors.name)}</span> : null}
          </label>
          <label className={`field ${errors.email ? "is-invalid" : ""}`}>
            <span className="field-label">{copy.email}</span>
            <input type="email" value={values.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" required aria-invalid={errors.email ? true : undefined} />
            {errors.email ? <span className="field-error">{textFor(errors.email)}</span> : null}
          </label>
          <label className={`field ${errors.phone ? "is-invalid" : ""}`}>
            <span className="field-label">{copy.phone}</span>
            <input type="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} autoComplete="tel" required aria-invalid={errors.phone ? true : undefined} />
            {errors.phone ? <span className="field-error">{textFor(errors.phone)}</span> : null}
          </label>
        </div>
      </fieldset>

      <fieldset className="mt-12">
        <legend className="font-serif text-3xl text-navy">{copy.route}</legend>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <label className={`field ${errors.pickup ? "is-invalid" : ""}`}>
            <span className="field-label">{copy.pickup}</span>
            <input value={values.pickup} onChange={(event) => update("pickup", event.target.value)} autoComplete="off" required aria-invalid={errors.pickup ? true : undefined} />
            {errors.pickup ? <span className="field-error">{textFor(errors.pickup)}</span> : null}
          </label>
          <label className={`field ${errors.delivery ? "is-invalid" : ""}`}>
            <span className="field-label">{copy.delivery}</span>
            <input value={values.delivery} onChange={(event) => update("delivery", event.target.value)} autoComplete="off" required aria-invalid={errors.delivery ? true : undefined} />
            {errors.delivery ? <span className="field-error">{textFor(errors.delivery)}</span> : null}
          </label>
          <label className={`field ${errors.date ? "is-invalid" : ""}`}>
            <span className="field-label">{copy.date}</span>
            <input type="date" min={minDate || undefined} value={values.date} onChange={(event) => update("date", event.target.value)} required aria-invalid={errors.date ? true : undefined} />
            {errors.date ? <span className="field-error">{textFor(errors.date)}</span> : null}
          </label>
          <label className={`field ${errors.transportType ? "is-invalid" : ""}`}>
            <span className="field-label">{copy.type}</span>
            <select value={values.transportType} onChange={(event) => update("transportType", event.target.value)} required aria-invalid={errors.transportType ? true : undefined}>
              <option value="">{copy.choose}</option>
              {options.map((type) => (
                <option key={type.slug} value={type.slug}>
                  {type.title}
                </option>
              ))}
            </select>
            {errors.transportType ? <span className="field-error">{textFor(errors.transportType)}</span> : null}
          </label>
        </div>
      </fieldset>

      <fieldset className="mt-12">
        <legend className="font-serif text-3xl text-navy">{copy.shipment}</legend>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <label className="field">
            <span className="field-label">{copy.pieces}</span>
            <input value={values.pieces} onChange={(event) => update("pieces", event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{copy.weight}</span>
            <input value={values.weight} onChange={(event) => update("weight", event.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">{copy.dimensions}</span>
            <input value={values.dimensions} onChange={(event) => update("dimensions", event.target.value)} />
          </label>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {(
            [
              ["express", copy.express],
              ["cooling", copy.cooling],
              ["tailLift", copy.tailLift],
              ["sideLoading", copy.sideLoading],
              ["topLoading", copy.topLoading],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex items-center gap-3 border border-line px-3 py-3">
              <input type="checkbox" checked={values[key]} onChange={(event) => update(key, event.target.checked)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <label className="field mt-6">
          <span className="field-label">{copy.requirements}</span>
          <textarea value={values.requirements} onChange={(event) => update("requirements", event.target.value)} />
        </label>
        <label className="field mt-6">
          <span className="field-label">{copy.message}</span>
          <textarea value={values.message} onChange={(event) => update("message", event.target.value)} />
        </label>
      </fieldset>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? copy.sending : copy.submit}
        </button>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          {copy.privacyBefore}{" "}
          <Link className="link-inline" href={href(locale, "/datenschutz")}>
            {copy.privacyLink}
          </Link>
          {copy.privacyAfter}
        </p>
      </div>
    </form>
  );
}
