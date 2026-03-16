import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getHomeContent, getSettings, getTours, pickTranslation } from "@/lib/api";

const features = [
  {
    icon: "01",
    title: "Local expertise",
    text: "Routes designed by people who know the mountains, roads, seasons and hidden viewpoints of Kyrgyzstan."
  },
  {
    icon: "02",
    title: "Flexible itineraries",
    text: "Private travel, day tours and multi-day adventures that can be adjusted to your timing and pace."
  },
  {
    icon: "03",
    title: "Fast WhatsApp planning",
    text: "Pick a tour, choose a date and reach the team directly through WhatsApp without extra friction."
  }
];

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
          <div className="hero-eyebrow">Adventure travel in Kyrgyzstan</div>

          <h1 className="hero-title">
            Explore wild landscapes with a clean and premium travel experience.
          </h1>

          <p className="hero-text">
            Unknomads helps travelers discover alpine lakes, canyons, nomadic culture and mountain
            routes through curated tours with simple planning and direct WhatsApp communication.
          </p>

          <div className="hero-actions">
            <Link className="button-primary" href={`/${locale}/tours`}>
              Browse tours
            </Link>
            <Link className="button-secondary" href={`/${locale}/tours`}>
              Plan your route
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-stat-card">
            <div className="hero-stat-grid">
              <div>
                <div className="hero-stat-number">100%</div>
                <div className="hero-stat-label">WhatsApp-first communication</div>
              </div>
              <div>
                <div className="hero-stat-number">DE / EN / RU</div>
                <div className="hero-stat-label">Region-based language flow</div>
              </div>
              <div>
                <div className="hero-stat-number">24/7</div>
                <div className="hero-stat-label">Fast trip planning workflow</div>
              </div>
            </div>
          </div>

          <div className="hero-stat-card">
            <div className="small-muted">Brand</div>
            <div style={{ marginTop: 8, fontSize: 28, fontWeight: 900, letterSpacing: "-0.04em" }}>
              {settings.company_name}
            </div>
            <p style={{ margin: "10px 0 0", color: "#6b7280", lineHeight: 1.7 }}>
              Built for tourists who want a modern, trustworthy and beautiful gateway to the best
              routes in Kyrgyzstan.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2 className="section-title">Why travelers choose Unknomads</h2>
            <p className="section-text">
              Clear structure, premium presentation and a direct path from discovery to confirmed
              communication.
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
            <h2 className="section-title">Popular tours</h2>
            <p className="section-text">
              Start with the most attractive routes and move travelers straight into a focused tour
              detail page.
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
              <h2 className="section-title">Experience the mood of the journey</h2>
              <p className="section-text">
                Gallery blocks are now managed from Django Admin.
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
                Social proof is one of the strongest conversion elements for tourism landing pages.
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
        <h2 className="cta-band-title">Make trip planning simple for the traveler.</h2>
        <p className="cta-band-text">
          The flow is straightforward: discover a route, check available dates and send one clear
          WhatsApp message with the selected tour.
        </p>
        <div className="hero-actions">
          <Link className="button-primary" href={`/${locale}/tours`}>
            Start planning
          </Link>
          <Link className="button-dark" href={`/${locale}/tours`}>
            Explore all routes
          </Link>
        </div>
      </section>
    </main>
  );
}