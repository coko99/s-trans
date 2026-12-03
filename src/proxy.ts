import { NextResponse, type NextRequest } from "next/server";
import { locales } from "@/i18n/config";
import { GATE_COOKIE, isValidGateToken, safeNextPath } from "@/lib/gate";

function hasLocale(pathname: string) {
  return locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/zugang") return NextResponse.next();

  const open = await isValidGateToken(request.cookies.get(GATE_COOKIE)?.value);

  if (pathname.startsWith("/api/") || pathname.includes(".")) {
    if (pathname.startsWith("/api/") && pathname !== "/api/zugang" && !open) {
      return NextResponse.json({ ok: false, error: "forbidden" }, { status: 401 });
    }
    return NextResponse.next();
  }

  const localized = hasLocale(pathname) ? `${pathname}${search}` : pathname === "/" ? `/de${search}` : `/de${pathname}${search}`;

  if (!open) {
    const url = request.nextUrl.clone();
    const next = safeNextPath(localized);
    url.pathname = "/zugang";
    url.search = "";
    if (next !== "/de") url.searchParams.set("next", next);
    return NextResponse.redirect(url);
  }

  if (!hasLocale(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/de" : `/de${pathname}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/zugang|_next/static|_next/image|images/|icon.svg|og.jpg|robots.txt|sitemap.xml|favicon.ico).*)"],
};