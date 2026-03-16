import type { ReactNode } from "react";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

export function generateStaticParams(): { locale: Locale }[] {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const locale = params.locale as Locale;

  return (
    <html lang={locale}>
      <body>
        <div className="page-shell">
          <header className="site-header">
            <Link className="brand" href={`/${locale}`}>
              <span className="brand-mark">uk</span>
              nomads
            </Link>

            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
              <nav className="nav">
                <Link href={`/${locale}`}>Home</Link>
                <Link href={`/${locale}/tours`}>Tours</Link>
                <Link href={`/${locale}/tours`}>Routes</Link>
              </nav>

              <LanguageSwitcher currentLocale={locale} />
            </div>
          </header>

          {children}

          <footer className="footer">
            © 2026 UK Nomads — Kyrgyzstan adventures, mountain routes, premium private trips.
          </footer>
        </div>
      </body>
    </html>
  );
}