import { templateRoutes } from "../../app/routes/routeConfig";
import { TemplateCardGrid } from "./components/TemplateCardGrid";
import { useTranslation } from "react-i18next";

export function TemplateLandingPage() {
  const { t } = useTranslation();

  return (
    <section className="stack-24">
      <header className="page-header page-header-elevated">
        <p className="eyebrow">{t("landingEyebrow")}</p>
        <h1>{t("landingTitle")}</h1>
        <p>{t("landingDescription")}</p>
        <p className="status-inline">✅ {t("landingStatus")}</p>
        <div className="kpi-row">
          <span className="kpi-chip">{t("kpiRoutes")}</span>
          <span className="kpi-chip">{t("kpiArchitecture")}</span>
          <span className="kpi-chip">{t("kpiQuality")}</span>
        </div>
      </header>

      <TemplateCardGrid routes={templateRoutes} />
    </section>
  );
}
