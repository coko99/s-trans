"use client";

import { company } from "@/data/company";
import { useI18n } from "@/i18n/provider";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { dict } = useI18n();
  return (
    <div className="mx-auto max-w-xl px-5 py-28">
      <h1 className="font-serif text-5xl text-navy">{dict.error.title}</h1>
      <p className="mt-4 text-muted">
        {dict.error.before}{" "}
        <a className="link-inline" href={`tel:${company.phones[0].tel}`}>
          {company.phones[0].display}
        </a>
        .
      </p>
      <button type="button" className="btn btn-primary mt-8" onClick={() => reset()}>
        {dict.error.retry}
      </button>
    </div>
  );
}
