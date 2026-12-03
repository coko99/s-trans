import type { Metadata } from "next";
import Link from "next/link";
import { sans, serif } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seite nicht gefunden | S-TRANSPORT",
  description: "Die angeforderte Seite gibt es nicht.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="de-AT" className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#f7f6f3] text-ink">
        <main className="mx-auto max-w-xl px-5 py-28">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 font-serif text-5xl text-navy">Seite nicht gefunden</h1>
          <p className="mt-4 text-lg text-muted">Die angeforderte Seite gibt es nicht. Prüfen Sie die Adresse oder kehren Sie zur Startseite zurück.</p>
          <p className="mt-3 text-muted">This page does not exist. / Ova stranica ne postoji.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/de" className="btn btn-primary">
              Zur Startseite
            </Link>
            <Link href="/en" className="btn btn-line-dark">
              English
            </Link>
            <Link href="/sr" className="btn btn-line-dark">
              Srpski
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
