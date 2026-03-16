import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { getHomeContent, getSettings, getTours, pickTranslation } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

const features = [
  {
    icon: "01",
    title: "Local expertise",
    text: "Routes are assembled with deep local knowledge of roads, weather, mountain rhythm and traveler expectations."
  },
  {
    icon: "02",
    title: "Bold brand style",
    text: "The visual identity now feels stronger, cleaner and more memorable for international tourists."
  },
  {
    icon: "03",
    title: "Fast contact flow",
    text: "The path from choosing a route to sending a WhatsApp request stays simple and friction-free."
  }
];

export async function generateMetadata({
  params
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  return buildMetadata({
    locale: params.locale,
    pathname: "",
    title: "UK Nomads — Premium tours in Kyrgyzstan",
    description:
      "Discover premium day tours, trekking routes and multi-day adventures across Kyrgyzstan with direct WhatsApp planning."
  });
}

export default async function Home({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const [settings, tours, homeContent] = await Promise.all([
    getSettings(),
    getTours(),
    getHomeContent()
  ]);

  const gallery = homeContent.gallery.slice(0, 3);
  const founderStory = homeContent.founder_story;

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-eyebrow">United nomads of kyrgyzstan</div>

          <h1 className="hero-title">Wild routes. Strong identity. Clean premium travel design.</h1>

          <p className="hero-text">
            UK Nomads presents Kyrgyzstan through a brighter, bolder and more memorable visual
            language. The site now feels more like a real travel brand and less like a generic tour
            catalog.
          </p>

          <div className="hero-actions">
            <Link className="button-primary" href={`/${locale}/tours`}>
              Browse tours
            </Link>
            <Link className="button-secondary" href={`/${locale}/tours`}>
              Start planning
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <div
            className="hero-stat-card"
            style={{
              background: "#0a2d52",
              color: "#ffffff",
              borderColor: "rgba(10,45,82,0.3)"
            }}
          >
            <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 0.88, textTransform: "uppercase" }}>
              uk
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: "0.18em",
                textTransform: "uppercase"
              }}
            >
              Nomads
            </div>
            <div style={{ marginTop: 14, color: "rgba(255,255,255,0.76)", lineHeight: 1.7, fontSize: 14 }}>
              Inspired by the visual direction of your uploaded logo: high contrast yellow background
              and deep navy brand tone.
            </div>
          </div>

          <div className="hero-stat-card">
            <div className="hero-stat-grid">
              <div>
                <div className="hero-stat-number">DE / EN / RU</div>
                <div className="hero-stat-label">Region-based language flow</div>
              </div>
              <div>
                <div className="hero-stat-number">100%</div>
                <div className="hero-stat-label">WhatsApp-first contact</div>
              </div>
              <div>
                <div className="hero-stat-number">24/7</div>
                <div className="hero-stat-label">Fast travel planning</div>
              </div>
            </div>
          </div>

          <div className="hero-stat-card">
            <div className="small-muted">Brand</div>
            <div style={{ marginTop: 8, fontSize: 26, fontWeight: 900, letterSpacing: "-0.05em", textTransform: "uppercase" }}>
              {settings.company_name}
            </div>
            <p style={{ margin: "10px 0 0", color: "#35506c", lineHeight: 1.75, fontSize: 14 }}>
              A sharper and more compact typography system makes the interface feel more premium and
              less oversized.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2 className="section-title">Why this redesign works better</h2>
            <p className="section-text">
              The logo direction is strong, so the site now follows that same energy: bold color,
              compact type, sharp contrast and cleaner hierarchy.
            </p>
          </div>
        </div>

        <div className="grid-3">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-text">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2 className="section-title">Featured routes</h2>
            <p className="section-text">
              The cards now sit on a warmer premium background and use a tighter type scale.
            </p>
          </div>
          <Link href={`/${locale}/tours`} className="button-primary">
            View all tours
          </Link>
        </div>

        <div className="tour-grid">
          {tours.results.slice(0, 6).map((tour) => {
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
                      "A curated travel route designed for modern adventure seekers."}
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
      </section>

      {gallery.length ? (
        <section className="section">
          <div className="section-head">
            <div>
              <h2 className="section-title">Brand mood</h2>
              <p className="section-text">
                This section now visually matches the yellow and navy identity much better.
              </p>
            </div>
          </div>

          <div className="gallery-grid">
            <article className={`gallery-card ${gallery[0]?.variant === "tall" ? "tall" : ""}`}>
              {gallery[0]?.image ? (
                <Image
                  src={gallery[0].image}
                  alt={gallery[0].title}
                  fill
                  className="tour-cover-image"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              ) : null}
              <div className="gallery-label">{gallery[0]?.label}</div>
              <h3 className="gallery-title">{gallery[0]?.title}</h3>
              <p className="gallery-text">{gallery[0]?.text}</p>
            </article>

            <div className="gallery-stack">
              {gallery.slice(1).map((item) => (
                <article
                  className={`gallery-card ${item.variant === "light" ? "light" : ""}`}
                  key={`${item.order}-${item.title}`}
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="tour-cover-image"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  ) : null}
                  <div className="gallery-label">{item.label}</div>
                  <h3 className="gallery-title">{item.title}</h3>
                  <p className="gallery-text">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {homeContent.reviews.length ? (
        <section className="section">
          <div className="section-head">
            <div>
              <h2 className="section-title">Traveler feedback</h2>
              <p className="section-text">
                Reviews also feel stronger when placed on a tighter and more contrast-driven system.
              </p>
            </div>
          </div>

          <div className="review-grid">
            {homeContent.reviews.map((review) => (
              <article className="review-card" key={`${review.order}-${review.author}`}>
                <div className="review-stars">{"★".repeat(Math.max(1, review.rating))}</div>
                <p className="review-text">{review.text}</p>
                <div className="review-author">{review.author}</div>
                <div className="review-role">{review.role}</div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {founderStory ? (
        <section className="section">
          <article className="story-card">
            <div className="story-visual">
              {founderStory.image ? (
                <Image
                  src={founderStory.image}
                  alt={founderStory.title}
                  fill
                  className="tour-cover-image"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              ) : null}
            </div>

            <div className="story-content">
              <h2 className="story-title">{founderStory.title}</h2>
              <p className="story-text">{founderStory.intro}</p>
              <p className="story-text">{founderStory.body}</p>

              <div className="story-points">
                {founderStory.point_one ? <div className="story-point">{founderStory.point_one}</div> : null}
                {founderStory.point_two ? <div className="story-point">{founderStory.point_two}</div> : null}
                {founderStory.point_three ? <div className="story-point">{founderStory.point_three}</div> : null}
              </div>
            </div>
          </article>
        </section>
      ) : null}

      <section className="cta-band">
        <h2 className="cta-band-title">Choose the route. Pick the date. Send the message.</h2>
        <p className="cta-band-text">
          The interface is now lighter, cleaner and visually tighter. It already feels much closer
          to a real travel brand.
        </p>
        <div className="hero-actions">
          <Link className="button-primary" href={`/${locale}/tours`}>
            Start planning
          </Link>
          <Link className="button-dark" href={`/${locale}/tours`}>
            Explore routes
          </Link>
        </div>
      </section>
    </main>
  );
}