import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getProjectDetailsData } from "./projectDetails.data";

function ProjectHeroSection() {
  const { projectHero } = getProjectDetailsData();

  return (
    <section className="pd-hero">
      <p className="eyebrow">{projectHero.eyebrow}</p>
      <p className="pd-meta-label">{projectHero.category}</p>
      <h1>{projectHero.title}</h1>
      <div className="pd-grid pd-grid-4">
        {projectHero.meta.map((item) => (
          <article key={item.label} className="pd-card">
            <p className="pd-muted">{item.label}</p>
            <h3>{item.value}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectOverviewSection() {
  const { t } = useTranslation();
  const { projectOverview } = getProjectDetailsData();

  return (
    <section className="pd-section">
      <div className="pd-section-head">
        <p className="eyebrow">{t("projectOverviewEyebrow")}</p>
        <h2>{projectOverview.title}</h2>
      </div>
      <div className="pd-grid pd-grid-2">
        <p className="pd-muted">{projectOverview.statement}</p>
        <ul className="pd-list">
          {projectOverview.strengths.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectGallerySection() {
  const { galleryItems } = getProjectDetailsData();

  return (
    <section className="pd-section">
      <div className="pd-grid pd-grid-4">
        {galleryItems.map((item) => (
          <article key={item} className="pd-card pd-gallery-item">
            <h3>{item}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectNarrativeSection() {
  const { projectNarrative, projectSnapshots } = getProjectDetailsData();

  return (
    <section className="pd-section">
      <div className="pd-grid pd-grid-2">
        <div>
          <p className="eyebrow">{projectNarrative.sectionTitle}</p>
          {projectNarrative.paragraphs.map((paragraph) => (
            <p key={paragraph} className="pd-muted pd-mb">
              {paragraph}
            </p>
          ))}
          <ul className="pd-list">
            {projectNarrative.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="pd-grid pd-grid-2">
          {projectSnapshots.map((item) => (
            <article key={item} className="pd-card pd-snapshot">
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectFeedbackSection() {
  const { t } = useTranslation();
  const { clientFeedback } = getProjectDetailsData();

  return (
    <section className="pd-section">
      <div className="pd-section-head">
        <p className="eyebrow">{t("projectTestimonialsEyebrow")}</p>
        <h2>{clientFeedback.heading}</h2>
      </div>
      <article className="pd-card">
        <p className="pd-quote">“{clientFeedback.quote}”</p>
        <h3>{clientFeedback.person}</h3>
        <p className="pd-muted">{clientFeedback.role}</p>
      </article>
      <div className="pd-actions">
        <Link to="/pages/contact" className="button">
          {t("projectGetInTouch")}
        </Link>
      </div>
    </section>
  );
}

export function ProjectDetailsPage() {
  useTranslation();

  return (
    <div className="stack-24">
      <ProjectHeroSection />
      <ProjectOverviewSection />
      <ProjectGallerySection />
      <ProjectNarrativeSection />
      <ProjectFeedbackSection />
    </div>
  );
}
