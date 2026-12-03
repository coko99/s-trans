"use client";

import Link from "next/link";
import { href } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { Container } from "@/components/site/Sections";

export default function NotFound() {
  const { locale, dict } = useI18n();
  return (
    <Container className="py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-6xl text-navy">{dict.notFound.title}</h1>
      <p className="mt-4 max-w-md text-lg text-muted">{dict.notFound.text}</p>
      <Link href={href(locale, "/")} className="btn btn-primary mt-8">
        {dict.notFound.home}
      </Link>
    </Container>
  );
}
