"use client";

import { usePathname, useRouter } from "next/navigation";
import { SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

type Props = {
  currentLocale: Locale;
};

function replaceLocaleInPath(pathname: string, nextLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return `/${nextLocale}`;
  }

  if (SUPPORTED_LOCALES.includes(segments[0] as Locale)) {
    segments[0] = nextLocale;
    return `/${segments.join("/")}`;
  }

  return `/${nextLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

function persistLocale(locale: Locale): void {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `locale=${locale}; path=/; max-age=${maxAge}; samesite=lax`;
}

export function LanguageSwitcher({ currentLocale }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {SUPPORTED_LOCALES.map((locale) => {
        const active = locale === currentLocale;

        return (
          <button
            key={locale}
            type="button"
            onClick={() => {
              persistLocale(locale);
              router.push(replaceLocaleInPath(pathname || "/", locale));
            }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 42,
              minHeight: 36,
              padding: "0 10px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 800,
              cursor: "pointer",
              border: active ? "1px solid #0f766e" : "1px solid #e5e7eb",
              background: active ? "#ccfbf1" : "#ffffff",
              color: active ? "#115e59" : "#374151"
            }}
          >
            {locale.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}