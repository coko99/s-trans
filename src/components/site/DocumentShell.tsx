import type { ReactNode } from "react";
import { sans, serif } from "@/lib/fonts";
import { Preloader } from "@/components/site/Preloader";

export function DocumentShell({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html lang={lang} className={`${sans.variable} ${serif.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-[#f7f6f3] text-ink">
        <script
          id="intro-flag"
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("strans-intro")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-done")}}catch(e){}`,
          }}
        />
        <Preloader />
        {children}
      </body>
    </html>
  );
}
