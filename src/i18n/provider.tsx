"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { htmlLang, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

const I18nContext = createContext<{ locale: Locale; dict: Dictionary } | null>(null);

export function I18nProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
}) {
  return (
    <I18nContext.Provider value={{ locale, dict }}>
      <HtmlLang />
      {children}
    </I18nContext.Provider>
  );
}

function HtmlLang() {
  const { locale } = useI18n();
  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
  }, [locale]);
  return null;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("I18nProvider missing");
  return value;
}
