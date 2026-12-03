"use client";

import { useState } from "react";
import { company } from "@/data/company";
import { useI18n } from "@/i18n/provider";

export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  const { dict } = useI18n();
  const line = `${company.address.street}, ${company.address.postalCode} ${dict.company.city}`;

  return (
    <div className="relative min-h-80 overflow-hidden border border-line bg-paper">
      {loaded ? (
        <iframe
          title={dict.map.title}
          src={company.map.embedSrc}
          className="h-80 w-full border-0 md:h-[28rem]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-80 flex-col items-start justify-end p-8 md:h-[28rem]">
          <p className="eyebrow">{dict.map.eyebrow}</p>
          <p className="mt-4 font-serif text-4xl text-navy">{line}</p>
          <p className="mt-3 max-w-md text-muted">{dict.map.note}</p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => setLoaded(true)}>
            {dict.map.load}
          </button>
        </div>
      )}
      <a className="link-inline absolute top-4 right-4 bg-white/90 px-3 py-2 text-sm" href={company.map.externalHref} target="_blank" rel="noopener noreferrer">
        {dict.map.open}
      </a>
    </div>
  );
}
