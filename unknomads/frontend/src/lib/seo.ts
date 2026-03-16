import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

const SITE_NAME = "Unknomads";
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

type BuildMetadataParams = {
  locale: Locale;
  pathname: string;
  title: string;
  description: string;
};

export function buildMetadata(params: BuildMetadataParams): Metadata {
  const canonical = `${BASE_URL}/${params.locale}${params.pathname.startsWith("/") ? params.pathname : `/${params.pathname}`}`;

  return {
    title: params.title,
    description: params.description,
    applicationName: SITE_NAME,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical,
      languages: {
        en: `${BASE_URL}/en${params.pathname}`,
        ru: `${BASE_URL}/ru${params.pathname}`,
        de: `${BASE_URL}/de${params.pathname}`
      }
    },
    openGraph: {
      title: params.title,
      description: params.description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description
    }
  };
}