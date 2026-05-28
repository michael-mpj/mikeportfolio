import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getTeamData } from "./team.data";

export function TeamPage() {
  const { t } = useTranslation();
  const { teamHero, teamMembers, teamStats } = getTeamData();

  return (
    <div className="stack-24">
      <section className="tm-hero">
        <p className="eyebrow">{teamHero.eyebrow}</p>
        <h1>{teamHero.title}</h1>
      </section>

      <section className="tm-section">
        <div className="tm-section-head">
          <p className="eyebrow">{t("teamSectionEyebrow")}</p>
          <h2>{t("teamSectionTitle")}</h2>
        </div>
        <div className="tm-grid tm-grid-3">
          {teamMembers.map((member) => (
            <article key={member.name} className="tm-card">
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tm-section">
        <div className="tm-grid tm-grid-4">
          {teamStats.map((item) => (
            <article key={item.value} className="tm-card tm-stat">
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
        <div className="tm-actions">
          <Link to="/pages/contact" className="button">
            {t("teamJoinUs")}
          </Link>
        </div>
      </section>
    </div>
  );
}
