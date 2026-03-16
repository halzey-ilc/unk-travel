import type { Locale } from "@/lib/i18n";

export type TourCategory = {
  slug: string;
  order: number;
};

export type TourTranslation = {
  lang: Locale;
  title: string;
  short_description: string;
  description: string;
  highlights: string;
  what_included: string;
  what_not_included: string;
};

export type TourListItem = {
  slug: string;
  category: TourCategory;
  duration_days: number;
  difficulty: "easy" | "medium" | "hard";
  base_price: string | null;
  currency: string;
  cover_image: string | null;
  translations: TourTranslation[];
};

export type TourDetail = TourListItem & {
  media: { file: string; alt: string; order: number }[];
  itinerary: {
    day_number: number;
    order: number;
    translations: { lang: Locale; title: string; description: string }[];
  }[];
  faqs: {
    order: number;
    translations: { lang: Locale; question: string; answer: string }[];
  }[];
};

export type Settings = {
  company_name: string;
  whatsapp_phone: string;
  default_currency: string;
  instagram_url: string;
  whatsapp_url: string;
  seo_default_title: string;
  seo_default_description: string;
};

export type AvailabilityDay = { date: string; available: boolean };

export type AvailabilityResponse = {
  slug: string;
  from: string;
  to: string;
  days: AvailabilityDay[];
};

export type HomeReview = {
  author: string;
  role: string;
  text: string;
  rating: number;
  order: number;
};

export type HomeGalleryItem = {
  label: string;
  title: string;
  text: string;
  image: string | null;
  variant: "default" | "tall" | "light";
  order: number;
};

export type FounderStory = {
  title: string;
  intro: string;
  body: string;
  point_one: string;
  point_two: string;
  point_three: string;
  image: string | null;
};

export type HomeContent = {
  reviews: HomeReview[];
  gallery: HomeGalleryItem[];
  founder_story: FounderStory | null;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000/api/v1";
const MEDIA_BASE = process.env.NEXT_PUBLIC_MEDIA_BASE ?? "http://localhost:8000";

async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status} for ${path}`);
  }

  return (await response.json()) as T;
}

export function toAbsoluteMediaUrl(input: string | null | undefined): string | null {
  if (!input) {
    return null;
  }

  if (input.startsWith("http://") || input.startsWith("https://")) {
    return input;
  }

  if (input.startsWith("/")) {
    return `${MEDIA_BASE}${input}`;
  }

  return `${MEDIA_BASE}/${input}`;
}

export async function getSettings(): Promise<Settings> {
  return apiGet<Settings>("/settings");
}

export async function getHomeContent(): Promise<HomeContent> {
  const data = await apiGet<HomeContent>("/home-content");

  return {
    ...data,
    gallery: data.gallery.map((item) => ({
      ...item,
      image: toAbsoluteMediaUrl(item.image)
    })),
    founder_story: data.founder_story
      ? {
          ...data.founder_story,
          image: toAbsoluteMediaUrl(data.founder_story.image)
        }
      : null
  };
}

export async function getCategories(): Promise<TourCategory[]> {
  return apiGet<TourCategory[]>("/categories");
}

export async function getTours(category?: string): Promise<{ results: TourListItem[] }> {
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  const data = await apiGet<{ results: TourListItem[] }>(`/tours${query}`);

  return {
    results: data.results.map((tour) => ({
      ...tour,
      cover_image: toAbsoluteMediaUrl(tour.cover_image)
    }))
  };
}

export async function getTour(slug: string): Promise<TourDetail> {
  const tour = await apiGet<TourDetail>(`/tours/${encodeURIComponent(slug)}`);

  return {
    ...tour,
    cover_image: toAbsoluteMediaUrl(tour.cover_image),
    media: tour.media.map((item) => ({
      ...item,
      file: toAbsoluteMediaUrl(item.file) ?? item.file
    }))
  };
}

export async function getAvailability(
  slug: string,
  from: string,
  to: string
): Promise<AvailabilityResponse> {
  const query = `?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
  return apiGet<AvailabilityResponse>(`/tours/${encodeURIComponent(slug)}/availability${query}`);
}

export function pickTranslation<T extends { lang: Locale }>(
  items: T[],
  locale: Locale
): T | null {
  return items.find((item) => item.lang === locale) ?? items.find((item) => item.lang === "en") ?? null;
}