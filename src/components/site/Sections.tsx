"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { href } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { Photo } from "@/components/site/Photo";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[76rem] px-5 md:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p> : null}
      <h2 className={`mt-3 font-serif text-[clamp(2.3rem,4.4vw,4.15rem)] leading-[1.05] ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {text ? <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${light ? "text-white/75" : "text-muted"}`}>{text}</p> : null}
    </div>
  );
}

export function CtaBand() {
  const { locale, dict } = useI18n();
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Photo
        src="/images/cta-bergstrasse.webp"
        alt={dict.cta.alt}
        sizes="100vw"
        className="absolute inset-0"
        imageClassName="object-[72%_center]"
      />
      <div className="absolute inset-0 bg-navy/40" />
      <Container className="relative z-10 py-24 md:py-32">
        <div className="glass-dark max-w-3xl p-8 md:p-12">
          <p className="eyebrow eyebrow-light">{dict.cta.eyebrow}</p>
          <h2 className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.02]">{dict.cta.title}</h2>
          <p className="mt-6 max-w-xl text-lg text-white/80">{dict.cta.text}</p>
          <Link href={href(locale, "/transportanfrage")} className="btn btn-light mt-10">
            {dict.cta.button}
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  imageClassName = "object-[70%_center]",
  mark,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  mark?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[46vh] items-end bg-navy text-white">
      <Photo src={image} alt={imageAlt} priority sizes="100vw" className="absolute inset-0" imageClassName={imageClassName} label="tr" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/40 via-navy/10 to-transparent" />
      <Container className="relative z-10 py-16 md:py-20">
        <div className="glass-dark max-w-3xl p-7 md:p-10">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          {mark ? <div className="mt-4">{mark}</div> : null}
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.02]">{title}</h1>
          {lead ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</p> : null}
        </div>
      </Container>
    </section>
  );
}
