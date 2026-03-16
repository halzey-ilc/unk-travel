import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { getCategories, getTours, pickTranslation } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  return buildMetadata({
    locale: params.locale,
    pathname: "/tours",
    title: "Tours — Unknomads",
    description:
      "Browse day tours, trekking routes and multi-day itineraries across Kyrgyzstan."
  });
}

export default async function ToursPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const [categories, tours] = await Promise.all([getCategories(), getTours()]);

  return (
    <main>
      <section className="section" style={{ marginTop: 8 }}>
        <div className="section-head">
          <div>
            <h1 className="section-title">Tours</h1>
            <p className="section-text">
              A focused catalog for day trips, multi-day routes and mountain experiences.
            </p>
          </div>
        </div>

        <div className="category-row">
          {categories.map((category) => (
            <span key={category.slug} className="category-chip">
              {category.slug}
            </span>
          ))}
        </div>

        <div className="tour-grid" style={{ marginTop: 22 }}>
          {tours.results.map((tour) => {
            const translation = pickTranslation(tour.translations, locale);

            return (
              <Link key={tour.slug} href={`/${locale}/tours/${tour.slug}`} className="tour-card">
                <div className="tour-cover">
                  {tour.cover_image ? (
                    <>
                      <Image
                        src={tour.cover_image}
                        alt={translation?.title ?? tour.slug}
                        fill
                        className="tour-cover-image"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="tour-cover-overlay" />
                    </>
                  ) : null}
                  <span className="tour-cover-badge">{tour.category.slug}</span>
                </div>

                <div className="tour-body">
                  <h3 className="tour-title">{translation?.title ?? tour.slug}</h3>
                  <p className="tour-description">
                    {translation?.short_description ||
                      "A curated route across mountain landscapes and local highlights."}
                  </p>

                  <div className="tour-meta">
                    <span className="meta-chip">{tour.duration_days} day(s)</span>
                    <span className="meta-chip">{tour.difficulty}</span>
                    <span className="meta-chip">
                      {tour.base_price ? `$${tour.base_price}` : "Price on request"}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {!tours.results.length ? (
          <div className="empty-card" style={{ marginTop: 18 }}>
            <h3 style={{ marginTop: 0 }}>No tours yet</h3>
            <p className="section-text" style={{ marginTop: 0 }}>
              Create categories and tours in Django Admin, publish them and they will appear here.
            </p>
          </div>
        ) : null}
      </section>
    </main>
  );
}