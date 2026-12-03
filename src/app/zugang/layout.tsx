import type { Metadata, Viewport } from "next";
import { DocumentShell } from "@/components/site/DocumentShell";
import "../globals.css";

export const metadata: Metadata = {
  title: "Coming soon",
  description: "Die Website von S-TRANSPORT wird in Kürze veröffentlicht.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#08111c",
  width: "device-width",
  initialScale: 1,
};

export default function ZugangLayout({ children }: { children: React.ReactNode }) {
  return <DocumentShell lang="de-AT">{children}</DocumentShell>;
}
