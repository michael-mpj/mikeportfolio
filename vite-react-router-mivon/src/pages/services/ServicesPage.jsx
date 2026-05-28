import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getServicesData } from "./services.data";

function ServicesHeroSection() {
  const { servicesHero } = getServicesData();

  return (
    <section className="sv-hero">
      <p className="eyebrow">{servicesHero.eyebrow}</p>
      <h1>{servicesHero.title}</h1>
      <div className="sv-grid sv-grid-2">
        {servicesHero.stats.map((stat) => (
          <article key={stat.value} className="sv-card sv-stat">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  const { t } = useTranslation();
  const { capabilities } = getServicesData();

  return (
    <section className="sv-section">
      <div className="sv-section-head">
        <p className="eyebrow">{t("servicesCapabilitiesEyebrow")}</p>
        <h2>{t("servicesCapabilitiesTitle")}</h2>
      </div>
      <div className="sv-grid sv-grid-2">
        {capabilities.map((item) => (
          <article key={item.id} className="sv-card">
            <h3>{item.title}</h3>
            <p className="sv-muted">{item.summary}</p>
            <Link to="/portfolio/project-details" className="button button-secondary">
              {t("homeViewProject")}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function ServiceCardsSection() {
  const { serviceCards } = getServicesData();

  return (
    <section className="sv-section">
      <div className="sv-grid sv-grid-2">
        {serviceCards.map((card) => (
          <article key={card.code} className="sv-card">
            <p className="sv-index">{card.code}</p>
            <h3>{card.title}</h3>
            <p className="sv-muted">{card.description}</p>
            <div className="sv-tags">
              {card.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const { t } = useTranslation();
  const { servicesTestimonials } = getServicesData();

  return (
    <section className="sv-section">
      <div className="sv-section-head">
        <p className="eyebrow">{t("servicesTestimonialsEyebrow")}</p>
        <h2>{t("servicesTestimonialsTitle")}</h2>
      </div>
      <div className="sv-grid sv-grid-3">
        {servicesTestimonials.map((item) => (
          <article key={item.quote} className="sv-card">
            <p>“{item.quote}”</p>
            <h3>{item.name}</h3>
            <p className="sv-muted">{item.role}</p>
          </article>
        ))}
      </div>
      <div className="sv-actions">
        <Link to="/pages/pricing" className="button">
          {t("servicesSeePricing")}
        </Link>
      </div>
    </section>
  );
}

export function ServicesPage() {
  useTranslation();

  return (
    <div className="stack-24">
      <ServicesHeroSection />
      <CapabilitiesSection />
      <ServiceCardsSection />
      <TestimonialsSection />
    </div>
  );
}
