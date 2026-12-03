"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { company } from "@/data/company";
import { href } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";

export function ContactFab() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { locale, dict } = useI18n();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      const root = document.getElementById("contact-fab");
      if (root && !root.contains(target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div id="contact-fab" className="fixed z-40" style={{ right: "1.25rem", bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
      {open ? (
        <div id={panelId} className="glass mb-3 w-72 p-2 text-sm text-ink">
          {company.phones.map((phone) => (
            <a key={phone.tel} className="block px-3 py-3 hover:bg-paper" href={`tel:${phone.tel}`}>
              {dict.fab.call} {phone.display}
            </a>
          ))}
          <a className="block px-3 py-3 hover:bg-paper" href={`mailto:${company.emails.general}`}>
            {company.emails.general}
          </a>
          <a className="block px-3 py-3 hover:bg-paper" href={`mailto:${company.emails.dispatch}`}>
            {company.emails.dispatch}
          </a>
          <Link className="block px-3 py-3 hover:bg-paper" href={href(locale, "/transportanfrage")} onClick={() => setOpen(false)}>
            {dict.nav.inquiry}
          </Link>
        </div>
      ) : null}
      <button
        type="button"
        className="glass grid h-14 w-14 place-items-center rounded-full text-navy"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? dict.fab.close : dict.fab.open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <span aria-hidden="true" className="text-xl leading-none">
            ×
          </span>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6.5 4.5h3l1.5 3.5-2 1.2a12 12 0 0 0 5.8 5.8l1.2-2 3.5 1.5v3A1.5 1.5 0 0 1 18 19 14.5 14.5 0 0 1 5 6a1.5 1.5 0 0 1 1.5-1.5Z" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        )}
      </button>
    </div>
  );
}
