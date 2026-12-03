"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/site/Logo";

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-done")) {
      const id = window.setTimeout(() => setDone(true), 0);
      return () => window.clearTimeout(id);
    }
    const hide = window.setTimeout(() => {
      document.documentElement.classList.add("intro-done");
      sessionStorage.setItem("strans-intro", "1");
    }, 1700);
    const remove = window.setTimeout(() => setDone(true), 2150);
    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(remove);
    };
  }, []);

  if (done) return null;

  return (
    <div className="preloader" aria-hidden="true">
      <div className="flex flex-col items-center">
        <Logo tone="light" />
        <div className="preloader-run">
          <svg className="preloader-truck" viewBox="0 0 96 32" width="96" height="32" aria-hidden="true">
            <rect x="1" y="5" width="48" height="19" fill="none" stroke="#f7f5f1" strokeWidth="1.25" />
            <rect className="preloader-pkg is-1" x="6" y="9" width="10" height="11" fill="#9a7842" />
            <rect className="preloader-pkg is-2" x="19.5" y="9" width="10" height="11" fill="#9a7842" />
            <rect className="preloader-pkg is-3" x="33" y="9" width="10" height="11" fill="#9a7842" />
            <path d="M50 11h16l12 13H50Z" fill="none" stroke="#f7f5f1" strokeWidth="1.25" />
            <path d="M58 11.6h7.5l6 6.6H58Z" fill="none" stroke="#9a7842" strokeWidth="1" />
            <circle cx="20" cy="27.4" r="2.7" fill="none" stroke="#f7f5f1" strokeWidth="1.25" />
            <circle cx="68" cy="27.4" r="2.7" fill="none" stroke="#f7f5f1" strokeWidth="1.25" />
          </svg>
          <span className="preloader-road">
            <span />
          </span>
        </div>
      </div>
    </div>
  );
}
