import { NextRequest, NextResponse } from "next/server";
import { SUPPORTED_LOCALES, normalizeLocale } from "@/lib/i18n";

function getLocaleFromCookie(req: NextRequest): string | null {
  return req.cookies.get("locale")?.value ?? null;
}

function getLocaleFromHeader(req: NextRequest): string | null {
  const accept = req.headers.get("accept-language");
  if (!accept) return null;
  return accept.split(",")[0]?.trim() ?? null;
}

function getLocaleFromGeo(req: NextRequest): string | null {
  // Cloudflare: CF-IPCountry
  const cc = req.headers.get("cf-ipcountry");
  if (!cc) return null;

  const country = cc.toUpperCase();
  if (country === "DE" || country === "AT" || country === "CH") return "de";

  const ruLike = new Set([
    "RU",
    "KZ",
    "KG",
    "UZ",
    "TJ",
    "TM",
    "AZ",
    "AM",
    "BY",
    "MD",
    "UA",
    "GE"
  ]);
  if (ruLike.has(country)) return "ru";

  return "en";
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Ignore Next internals and assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const hasLocalePrefix = SUPPORTED_LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocalePrefix) return NextResponse.next();

  const cookieLocale = getLocaleFromCookie(req);
  const headerLocale = getLocaleFromHeader(req);
  const geoLocale = getLocaleFromGeo(req);

  const locale = normalizeLocale(cookieLocale ?? headerLocale ?? geoLocale ?? "en");
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"]
};