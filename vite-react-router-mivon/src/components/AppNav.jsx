import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const links = [
  { to: "/", labelKey: "routeMap" },
  { to: "/home/main", labelKey: "homeMain" },
  { to: "/pages/about", labelKey: "about" },
  { to: "/portfolio/project-details", labelKey: "projectDetails" },
  { to: "/blog", labelKey: "blog" },
];

export function AppNav() {
  const { t } = useTranslation();

  return (
    <header className="app-nav">
      <div className="brand-block">
        <strong>{t("brandTitle")}</strong>
        <span>{t("brandSubtitle")}</span>
      </div>

      <nav className="nav-links" aria-label="Primary">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "active" : undefined)}
          >
            {t(link.labelKey)}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
