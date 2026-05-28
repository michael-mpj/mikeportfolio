import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

/**
 * @typedef {Object} TemplateRoute
 * @property {string} id
 * @property {string} group
 * @property {string} sourceFile
 * @property {string} path
 * @property {string} label
 * @property {boolean} migrated
 */

/**
 * @param {TemplateRoute[]} routes
 * @returns {Record<string, TemplateRoute[]>}
 */
function groupBy(routes) {
  /** @type {Record<string, TemplateRoute[]>} */
  const grouped = {};

  for (const route of routes) {
    if (!grouped[route.group]) {
      grouped[route.group] = [];
    }
    grouped[route.group].push(route);
  }

  return grouped;
}

/** @param {{ routes: TemplateRoute[] }} props */
export function TemplateCardGrid({ routes }) {
  const { t } = useTranslation();
  const grouped = groupBy(routes);

  return (
    <div className="stack-24">
      {Object.entries(grouped).map(([groupName, groupRoutes]) => (
        <section key={groupName} className="route-group">
          <h2>{t(groupName)}</h2>
          <div className="card-grid">
            {groupRoutes.map((route) => (
              <Link key={route.id} to={route.path} className="template-card">
                {route.migrated ? (
                  <span className="migrated-badge">{t("templateNativeReact")}</span>
                ) : null}
                <h3>{route.label}</h3>
                <p>{route.path}</p>
                <small>
                  {t("templateSource")} /html/{route.sourceFile}
                </small>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
