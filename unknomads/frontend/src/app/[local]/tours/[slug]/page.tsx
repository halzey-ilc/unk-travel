import Image from "next/image";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { getSettings, getTour, pickTranslation } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { ClientDatePicker } from "./ClientDatePicker";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export async function generateMetadata({
  params
}: {
  params: { locale: Locale; slug: string };
}): Promise<Metadata> {
  const tour = await getTour(params.slug);
  const translation = pickTranslation(tour.translations, params.locale);

  return buildMetadata({
    locale: params.locale,
    pathname: `/tours/${params.slug}`,
    title: `${translation?.title ?? tour.slug} — Unknomads`,
    description:
      translation?.short_description ??
      "Discover tour details, availability and WhatsApp booking for this Kyrgyzstan route."
  });
}

export default async function TourPage({
  params
}: {
  params: { locale: Locale; slug: string };
}) {
  const locale = params.locale;
  const slug = params.slug;

  const [settings, tour] = await Promise.all([getSettings(), getTour(slug)]);
  const translation = pickTranslation(tour.translations, locale);

  return (
    <main>
      <section className="section" style={{ marginTop: 8 }}>
        <div className="section-head">
          <div>
            <h1 className="section-title">{translation?.title ?? tour.slug}</h1>
            <p className="section-text">
              {translation?.short_description ||
                "Premium route with direct WhatsApp planning and date selection."}
            </p>

            <div className="detail-meta">
              <span className="meta-chip">{tour.category.slug}</span>
              <span className="meta-chip">{tour.duration_days} day(s)</span>
              <span className="meta-chip">{tour.difficulty}</span>
              <span className="meta-chip">
                {tour.base_price ? `$${tour.base_price}` : "Price on request"}
              </span>
            </div>
          </div>
        </div>

        {tour.cover_image || tour.media.length ? (
          <section className="section" style={{ marginTop: 0 }}>
            <div className="tour-gallery-grid">
              {tour.cover_image ? (
                <div className="tour-gallery-item">
                  <Image
                    src={tour.cover_image}
                    alt={translation?.title ?? tour.slug}
                    fill
                    className="tour-gallery-image"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
              ) : null}

              {tour.media.slice(0, 3).map((item, index) => (
                <div className="tour-gallery-item" key={`${item.file}-${index}`}>
                  <Image
                    src={item.file}
                    alt={item.alt || `${translation?.title ?? tour.slug} ${index + 1}`}
                    fill
                    className="tour-gallery-image"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="detail-grid">
          <div style={{ display: "grid", gap: 16 }}>
            <article className="info-card">
              <h2 style={{ marginTop: 0 }}>Overview</h2>
              <div className="rich-text">{translation?.description ?? "Tour description will appear here."}</div>
            </article>

            {translation?.highlights ? (
              <article className="info-card">
                <h2 style={{ marginTop: 0 }}>Highlights</h2>
                <div className="rich-text">{translation.highlights}</div>
              </article>
            ) : null}

            {tour.itinerary.length ? (
              <article className="info-card">
                <h2 style={{ marginTop: 0 }}>Itinerary</h2>
                <div className="list-stack">
                  {tour.itinerary.map((day) => {
                    const dayTranslation =
                      day.translations.find((item) => item.lang === locale) ??
                      day.translations.find((item) => item.lang === "en");

                    return (
                      <div className="list-item" key={`${day.day_number}-${day.order}`}>
                        <h3 className="list-item-title">
                          Day {day.day_number}
                          {dayTranslation?.title ? ` — ${dayTranslation.title}` : ""}
                        </h3>
                        <div className="rich-text">{dayTranslation?.description ?? ""}</div>
                      </div>
                    );
                  })}
                </div>
              </article>
            ) : null}

            {translation?.what_included || translation?.what_not_included ? (
              <article className="info-card">
                <h2 style={{ marginTop: 0 }}>Trip details</h2>

                {translation?.what_included ? (
                  <>
                    <h3>Included</h3>
                    <div className="rich-text">{translation.what_included}</div>
                  </>
                ) : null}

                {translation?.what_not_included ? (
                  <>
                    <h3>Not included</h3>
                    <div className="rich-text">{translation.what_not_included}</div>
                  </>
                ) : null}
              </article>
            ) : null}

            {tour.faqs.length ? (
              <article className="info-card">
                <h2 style={{ marginTop: 0 }}>FAQ</h2>
                <div className="list-stack">
                  {tour.faqs.map((faq, index) => {
                    const faqTranslation =
                      faq.translations.find((item) => item.lang === locale) ??
                      faq.translations.find((item) => item.lang === "en");

                    if (!faqTranslation) {
                      return null;
                    }

                    return (
                      <div className="list-item" key={`${faq.order}-${index}`}>
                        <h3 className="list-item-title">{faqTranslation.question}</h3>
                        <div className="rich-text">{faqTranslation.answer}</div>
                      </div>
                    );
                  })}
                </div>
              </article>
            ) : null}
          </div>

          <aside className="side-card">
            <div className="small-muted">Booking flow</div>
            <h2 style={{ marginTop: 8, marginBottom: 8 }}>Choose a date and send request</h2>
            <p className="section-text" style={{ marginTop: 0 }}>
              Use the availability calendar and send the selected tour directly to WhatsApp.
            </p>

            <div style={{ marginTop: 16 }}>
              <ClientDatePicker
                slug={tour.slug}
                settingsPhone={settings.whatsapp_phone}
                locale={locale}
                tourTitle={translation?.title ?? tour.slug}
              />
            </div>

            <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #e5e7eb" }}>
              <div className="small-muted">Quick action</div>
              <div style={{ marginTop: 10 }}>
                <WhatsAppButton
                  phone={settings.whatsapp_phone}
                  locale={locale}
                  tourTitle={translation?.title ?? tour.slug}
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}