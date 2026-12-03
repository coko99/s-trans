import Image from "next/image";
import { Suspense } from "react";
import { Logo } from "@/components/site/Logo";
import { LocaleSwitcher } from "@/components/site/LocaleSwitcher";
import { GateForm } from "@/components/gate/GateForm";
import { localeFromPathname, stripLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { I18nProvider } from "@/i18n/provider";
import { safeNextPath } from "@/lib/gate";

export default function ZugangPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <Suspense fallback={null}>
      <GateScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function GateScreen({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const params = await searchParams;
  const nextPath = safeNextPath(params.next);
  const locale = localeFromPathname(nextPath);
  const dict = getDictionary(locale);

  return (
    <I18nProvider locale={locale} dict={dict}>
      <main className="relative grid min-h-svh place-items-center overflow-hidden bg-navy px-5 py-16 text-white">
        <Image
          src="/images/zugang-rastplatz.webp"
          alt={dict.gate.alt}
          fill
          quality={90}
          priority
          sizes="100vw"
          className="object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 bg-navy/55" />
        <section className="glass-dark relative z-10 w-full max-w-md p-8 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <Logo tone="light" since={dict.nav.since} />
            <LocaleSwitcher path={stripLocale(nextPath)} />
          </div>
          <p className="eyebrow eyebrow-light mt-8">{dict.gate.eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.02]">{dict.gate.title}</h1>
          <p className="mt-4 leading-relaxed text-white/80">{dict.gate.text}</p>
          <GateForm nextPath={nextPath} />
        </section>
      </main>
    </I18nProvider>
  );
}
