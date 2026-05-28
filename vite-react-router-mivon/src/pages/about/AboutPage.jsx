import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getAboutData } from "./about.data";

function AboutHeroSection() {
  const { aboutHero } = getAboutData();

  return (
    <section className="ap-hero">
      <p className="eyebrow">{aboutHero.eyebrow}</p>
      <h1>{aboutHero.title}</h1>
      <div className="ap-grid ap-grid-2">
        <ul className="ap-list">
          {aboutHero.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="ap-muted">{aboutHero.description}</p>
      </div>
    </section>
  );
}

function AboutServicesSection() {
  const { t } = useTranslation();
  const { aboutServices } = getAboutData();

  return (
    <section className="ap-section">
      <div className="ap-section-head">
        <p className="eyebrow">{t("aboutServicesEyebrow")}</p>
        <h2>{t("aboutServicesTitle")}</h2>
      </div>
      <div className="ap-grid ap-grid-2">
        {aboutServices.map((service) => (
          <article key={service.id} className="ap-card ap-row">
            <div>
              <p className="ap-index">{service.id}</p>
              <h3>{service.name}</h3>
            </div>
            <ul className="ap-list small">
              {service.bullets.map((item) => (
                <li key={item}>+ {item}</li>
              ))}
            </ul>
            <Link to="/pages/services" className="button button-secondary">
              {t("aboutViewService")}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutTeamSection() {
  const { t } = useTranslation();
  const { teamMembers } = getAboutData();

  return (
    <section className="ap-section">
      <div className="ap-section-head">
        <p className="eyebrow">{t("aboutTeamEyebrow")}</p>
        <h2>{t("aboutTeamTitle")}</h2>
      </div>
      <div className="ap-grid ap-grid-3">
        {teamMembers.map((member) => (
          <article key={member.name} className="ap-card">
            <h3>{member.name}</h3>
            <p className="ap-muted">{member.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutStatsSection() {
  const { stats } = getAboutData();

  return (
    <section className="ap-section">
      <div className="ap-grid ap-grid-4">
        {stats.map((item) => (
          <article key={item.value} className="ap-card ap-stat">
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutTestimonialsSection() {
  const { t } = useTranslation();
  const { testimonials } = getAboutData();

  return (
    <section className="ap-section">
      <div className="ap-section-head">
        <p className="eyebrow">{t("aboutTestimonialsEyebrow")}</p>
        <h2>{t("aboutTestimonialsTitle")}</h2>
      </div>
      <div className="ap-grid ap-grid-3">
        {testimonials.map((item) => (
          <article key={item.quote} className="ap-card">
            <p>“{item.quote}”</p>
            <h3>{item.name}</h3>
            <p className="ap-muted">{item.title}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AboutPage() {
  useTranslation();

  return (
    <div className="stack-24">
      <AboutHeroSection />
      <AboutServicesSection />
      <AboutTeamSection />
      <AboutStatsSection />
      <AboutTestimonialsSection />
    </div>
  );
}
