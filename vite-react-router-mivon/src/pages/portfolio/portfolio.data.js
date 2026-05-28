import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    portfolioByPath: {
      "/portfolio/parallax-slider": {
        eyebrow: "Portfolio",
        title: "Parallax Slider Showcase",
        mode: "slider",
      },
      "/portfolio/carousel": { eyebrow: "Portfolio", title: "Carousel Projects", mode: "carousel" },
      "/portfolio/parallax": { eyebrow: "Portfolio", title: "Parallax Projects", mode: "parallax" },
      "/portfolio/cards": { eyebrow: "Portfolio", title: "Project Cards", mode: "cards" },
      "/portfolio/elegant": { eyebrow: "Portfolio", title: "Elegant Portfolio", mode: "elegant" },
      "/portfolio/interactive": {
        eyebrow: "Portfolio",
        title: "Interactive Collection",
        mode: "interactive",
      },
      "/portfolio/grid": { eyebrow: "Portfolio", title: "Work Grid", mode: "grid" },
      "/portfolio/gallery": { eyebrow: "Portfolio", title: "Gallery Projects", mode: "gallery" },
    },
    portfolioItems: [
      { year: "2024", tag: "Design", title: "Gary Neville's digital presence" },
      { year: "2024", tag: "Branding", title: "Furniture designed to the extent" },
      { year: "2024", tag: "Marketing", title: "Consultancy inspiring environments" },
      { year: "2024", tag: "Product", title: "The Art of Digital Storytelling" },
      { year: "2024", tag: "Design", title: "Elevating Visual Narratives" },
      { year: "2024", tag: "Experience", title: "Redefining a leading talent group" },
    ],
  },
  ar: {
    portfolioByPath: {
      "/portfolio/parallax-slider": {
        eyebrow: "أعمالنا",
        title: "عرض شرائح بارالاكس",
        mode: "slider",
      },
      "/portfolio/carousel": { eyebrow: "أعمالنا", title: "مشاريع كاروسيل", mode: "carousel" },
      "/portfolio/parallax": { eyebrow: "أعمالنا", title: "مشاريع بارالاكس", mode: "parallax" },
      "/portfolio/cards": { eyebrow: "أعمالنا", title: "بطاقات المشاريع", mode: "cards" },
      "/portfolio/elegant": { eyebrow: "أعمالنا", title: "محفظة أنيقة", mode: "elegant" },
      "/portfolio/interactive": {
        eyebrow: "أعمالنا",
        title: "مجموعة تفاعلية",
        mode: "interactive",
      },
      "/portfolio/grid": { eyebrow: "أعمالنا", title: "شبكة الأعمال", mode: "grid" },
      "/portfolio/gallery": { eyebrow: "أعمالنا", title: "مشاريع المعرض", mode: "gallery" },
    },
    portfolioItems: [
      { year: "2024", tag: "التصميم", title: "الحضور الرقمي لـ Gary Neville" },
      { year: "2024", tag: "الهوية", title: "أثاث مصمم إلى أبعد حد" },
      { year: "2024", tag: "التسويق", title: "استشارات تلهم البيئات" },
      { year: "2024", tag: "المنتج", title: "فن السرد الرقمي" },
      { year: "2024", tag: "التصميم", title: "رفع مستوى السرد البصري" },
      { year: "2024", tag: "التجربة", title: "إعادة تعريف مجموعة مواهب رائدة" },
    ],
  },
};

export function getPortfolioData() {
  return isArabic() ? data.ar : data.en;
}
