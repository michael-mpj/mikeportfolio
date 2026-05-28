import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getPortfolioData } from "./portfolio.data";

export function PortfolioPage() {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const { portfolioByPath, portfolioItems } = getPortfolioData();
  const routeLabel = pathname.split("/").filter(Boolean).at(-1) ?? "portfolio";
  const current = portfolioByPath[pathname] ?? {
    eyebrow: "Portfolio",
    title: "Creative Portfolio",
    mode: "default",
  };
  const modeLabelByType = {
    slider: "Scroll-led storytelling with cinematic transitions.",
    carousel: "High-velocity browsing for sequential project discovery.",
    parallax: "Layered depth effects for immersive brand narratives.",
    cards: "Modular card-first browsing for concise scanning.",
    elegant: "Minimal composition with premium editorial spacing.",
    interactive: "Engagement-led showcase with richer interaction cues.",
    grid: "Dense portfolio visibility optimized for comparison.",
    gallery: "Curated gallery flow that prioritizes visual impact.",
    default: "Flexible portfolio layout ready for route-level customization.",
  };
  const modeCopy = modeLabelByType[current.mode] ?? modeLabelByType.default;

  return (
    <div className="stack-24">
      <section className="pf-hero">
        <p className="eyebrow">{current.eyebrow}</p>
        <h1>{current.title}</h1>
        <p className="pf-mode">
          {t("portfolioViewMode")}: {current.mode}
        </p>
        <p className="pf-hero-copy">{modeCopy}</p>
        <div className="pf-kpi-row">
          <span className="pf-kpi-chip">
            {t("portfolioProjects")} {portfolioItems.length}
          </span>
          <span className="pf-kpi-chip">
            {t("portfolioMode")} {current.mode}
          </span>
          <span className="pf-kpi-chip">
            {t("portfolioRoute")} {routeLabel}
          </span>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-grid">
          {portfolioItems.map((item) => (
            <article key={item.title} className="pf-card">
              <p>
                {item.year} • {item.tag}
              </p>
              <h3>{item.title}</h3>
              <Link to="/portfolio/project-details" className="button button-secondary">
                {t("portfolioViewDetails")}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
