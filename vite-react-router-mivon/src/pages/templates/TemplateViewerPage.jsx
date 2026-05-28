import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

/**
 * @typedef {Object} TemplateViewerTemplate
 * @property {string} group
 * @property {string} label
 * @property {string} path
 * @property {string} sourceFile
 */

/** @param {{ template: TemplateViewerTemplate }} props */
export function TemplateViewerPage({ template }) {
  const { t } = useTranslation();

  return (
    <>
      <header className="template-header">
        <div>
          <p className="eyebrow">{t(template.group)}</p>
          <h1>{template.label}</h1>
          <p>
            {t("viewerRouteTarget")} <code>{template.path}</code>
          </p>
          <p>
            {t("viewerLegacySource")} <code>/html/{template.sourceFile}</code>
          </p>
        </div>

        <div className="actions-row">
          <Link to="/" className="button">
            {t("routeMap")}
          </Link>
        </div>
      </header>

      <div className="viewer-wrap migration-panel">
        <h2>{t("viewerChecklist")}</h2>
        <ol>
          <li>{t("viewerChecklistItem1")}</li>
          <li>{t("viewerChecklistItem2")}</li>
          <li>{t("viewerChecklistItem3")}</li>
          <li>{t("viewerChecklistItem4")}</li>
          <li>{t("viewerChecklistItem5")}</li>
        </ol>

        <p>{t("viewerTip", { sourceFile: template.sourceFile })}</p>
      </div>
    </>
  );
}
