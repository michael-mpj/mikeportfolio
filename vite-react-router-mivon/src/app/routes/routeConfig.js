/** @typedef {[string, string]} TemplateEntry */

/**
 * @typedef {Object} TemplateRoute
 * @property {string} id
 * @property {string} group
 * @property {string} sourceFile
 * @property {string} path
 * @property {string} label
 * @property {boolean} migrated
 */

/** @type {TemplateEntry[]} */
const homes = [
  ["home-main.html", "/home/main"],
  ["home-creative-agency.html", "/home/creative-agency"],
  ["home-digital-agency.html", "/home/digital-agency"],
  ["home-modern-agency.html", "/home/modern-agency"],
  ["home-design-studio.html", "/home/design-studio"],
  ["home-creative-portfolio.html", "/home/creative-portfolio"],
  ["home-freelancer.html", "/home/freelancer"],
  ["home-personal.html", "/home/personal"],
];

/** @type {TemplateEntry[]} */
const pages = [
  ["page-about.html", "/pages/about"],
  ["page-services.html", "/pages/services"],
  ["page-team.html", "/pages/team"],
  ["page-pricing.html", "/pages/pricing"],
  ["page-faqs.html", "/pages/faqs"],
  ["page-contact.html", "/pages/contact"],
  ["about.html", "/legacy/about"],
  ["contact.html", "/legacy/contact"],
];

/** @type {TemplateEntry[]} */
const portfolio = [
  ["portfolio-parallax-slider.html", "/portfolio/parallax-slider"],
  ["portfolio-carousel.html", "/portfolio/carousel"],
  ["portfolio-parallax.html", "/portfolio/parallax"],
  ["portfolio-cards.html", "/portfolio/cards"],
  ["portfolio-elegant.html", "/portfolio/elegant"],
  ["portfolio-interactive.html", "/portfolio/interactive"],
  ["portfolio-grid.html", "/portfolio/grid"],
  ["portfolio-gallery.html", "/portfolio/gallery"],
  ["project-details.html", "/portfolio/project-details"],
];

/** @type {TemplateEntry[]} */
const blog = [
  ["blog.html", "/blog"],
  ["blog-details.html", "/blog/details"],
];

/** @param {string} fileName */
function toLabel(fileName) {
  return (
    fileName
      .replace(/\.html$/, "")
      .replace(/-/g, " ")
      /** @param {string} letter */
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

/**
 * @param {string} groupName
 * @param {TemplateEntry[]} entries
 * @returns {TemplateRoute[]}
 */
function mapGroup(groupName, entries) {
  /** @type {Set<string>} */
  const migratedPaths = new Set([
    "/home/main",
    "/pages/about",
    "/pages/services",
    "/pages/team",
    "/pages/pricing",
    "/pages/faqs",
    "/pages/contact",
    "/blog",
    "/blog/details",
    "/portfolio/parallax-slider",
    "/portfolio/carousel",
    "/portfolio/parallax",
    "/portfolio/cards",
    "/portfolio/elegant",
    "/portfolio/interactive",
    "/portfolio/grid",
    "/portfolio/gallery",
    "/portfolio/project-details",
  ]);

  return entries.map(([sourceFile, path]) => ({
    id: sourceFile.replace(".html", ""),
    group: groupName,
    sourceFile,
    path,
    label: toLabel(sourceFile),
    migrated: migratedPaths.has(path),
  }));
}

export const templateRoutes = [
  ...mapGroup("templateGroupHome", homes),
  ...mapGroup("templateGroupPages", pages),
  ...mapGroup("templateGroupPortfolio", portfolio),
  ...mapGroup("templateGroupBlog", blog),
];
