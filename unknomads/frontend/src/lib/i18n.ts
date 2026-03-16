export const SUPPORTED_LOCALES = ["en", "ru", "de"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function normalizeLocale(input: string | null | undefined): Locale {
  const v = (input ?? "").toLowerCase();
  if (v.startsWith("ru")) return "ru";
  if (v.startsWith("de")) return "de";
  return "en";
}