import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logoLight from "../../assets/images/logo-light.svg";
import languageFlags from "../../i18n/flags/flags.json";

const THEME_STORAGE_KEY = "site-theme";
const languageOptions = [
  { code: "en", label: languageFlags.en.label, flag: languageFlags.en.flag },
  { code: "ar", label: languageFlags.ar.label, flag: languageFlags.ar.flag },
];

const navItems = [
  {
    labelKey: "home",
    children: [
      { to: "/home/main", labelKey: "homeMain" },
      { to: "/home/creative-agency", labelKey: "creativeAgency" },
      { to: "/home/digital-agency", labelKey: "digitalAgency" },
      { to: "/home/modern-agency", labelKey: "modernAgency" },
      { to: "/home/design-studio", labelKey: "designStudio" },
      { to: "/home/creative-portfolio", labelKey: "creativePortfolio" },
      { to: "/home/freelancer", labelKey: "freelancer" },
      { to: "/home/personal", labelKey: "personal" },
    ],
  },
  {
    labelKey: "pages",
    children: [
      { to: "/pages/about", labelKey: "aboutUs" },
      { to: "/pages/services", labelKey: "services" },
      { to: "/pages/team", labelKey: "ourTeam" },
      { to: "/pages/pricing", labelKey: "pricing" },
      { to: "/pages/faqs", labelKey: "faqs" },
      { to: "/pages/contact", labelKey: "contactUs" },
    ],
  },
  {
    labelKey: "works",
    children: [
      { to: "/portfolio/parallax-slider", labelKey: "parallaxSlider" },
      { to: "/portfolio/carousel", labelKey: "carousel" },
      { to: "/portfolio/parallax", labelKey: "parallax" },
      { to: "/portfolio/cards", labelKey: "cards" },
      { to: "/portfolio/elegant", labelKey: "elegant" },
      { to: "/portfolio/interactive", labelKey: "interactive" },
      { to: "/portfolio/grid", labelKey: "workGrids" },
      { to: "/portfolio/gallery", labelKey: "gallery" },
      { to: "/portfolio/project-details", labelKey: "projectDetails" },
    ],
  },
  {
    labelKey: "blogs",
    children: [
      { to: "/blog", labelKey: "blogs" },
      { to: "/blog/details", labelKey: "blogDetails" },
    ],
  },
];

export function Header() {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState("dark");

  const language = i18n.resolvedLanguage || i18n.language || "en";
  const isArabic = language.startsWith("ar");
  const activeLanguageCode = isArabic ? "AR" : "EN";
  const activeLanguage =
    languageOptions.find((option) => (option.code === "ar" ? isArabic : !isArabic)) ||
    languageOptions[0];

  /** @param {string} flagFile */
  const getFlagUrl = (flagFile) => new URL(`../../i18n/flags/${flagFile}`, import.meta.url).href;

  /** @param {string} nextLanguage */
  const changeLanguage = (nextLanguage) => {
    i18n.changeLanguage(nextLanguage);
  };

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const preferredTheme =
      storedTheme ||
      (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

    setTheme(preferredTheme);
    document.body.classList.toggle("light", preferredTheme === "light");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";

    setTheme(nextTheme);
    document.body.classList.toggle("light", nextTheme === "light");
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  };

  return (
    <nav className="navbar navbar-expand-lg app-navbar">
      <div className="container align-items-center">
        {/* Logo */}
        <NavLink className="logo w-100px" to="/">
          <img src={logoLight} alt="logo" />
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="icon-bar">
            <i className="fas fa-bars"></i>
          </span>
        </button>

        {/* Navbar Links */}
        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav">
            {navItems.map((item) => (
              <li className="nav-item dropdown" key={item.labelKey}>
                <a
                  className="nav-link dropdown-toggle"
                  href="#!"
                  role="button"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="false"
                >
                  <span className="rolling-text">{t(item.labelKey)}</span>
                </a>

                <ul className="dropdown-menu">
                  {item.children.map((child) => (
                    <li key={child.to}>
                      <NavLink
                        to={child.to}
                        className={({ isActive }) => `dropdown-item ${isActive ? "active" : ""}`}
                      >
                        {t(child.labelKey)}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}

            {/* Contact */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/pages/contact">
                <span className="rolling-text">{t("contactUs")}</span>
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right Actions */}
        <div className="d-flex align-items-center gap-3">
          {/* Language Switch Dropdown */}
          <div className="dropdown lang-dropdown">
            <button
              type="button"
              className="theme-icon"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label={t("languageLabel")}
              title={t("languageLabel")}
            >
              <img
                src={getFlagUrl(activeLanguage.flag)}
                alt=""
                aria-hidden="true"
                className="lang-flag-icon"
              />
              <span className="badge position-absolute top-0 start-100 translate-middle">
                {activeLanguageCode}
              </span>
            </button>

            <ul className="dropdown-menu dropdown-menu-end">
              {languageOptions.map((option) => (
                <li key={option.code}>
                  <button
                    type="button"
                    className={`dropdown-item d-flex align-items-center gap-2 ${
                      (option.code === "ar" ? isArabic : !isArabic) ? "active" : ""
                    }`}
                    onClick={() => changeLanguage(option.code)}
                  >
                    <img
                      width={18}
                      height={18}
                      src={getFlagUrl(option.flag)}
                      alt=""
                      aria-hidden="true"
                      className="lang-flag-icon"
                    />
                    {option.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Theme Toggle */}
          <div className="dark-mode-icon">
            <button
              type="button"
              className="theme-icon"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? t("switchToDark") || "Switch to dark mode"
                  : t("switchToLight") || "Switch to light mode"
              }
              title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              <i aria-hidden="true" className="pe-7s-moon moon" title="Dark mode"></i>

              <i aria-hidden="true" className="pe-7s-sun sun" title="Light mode"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
