import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    projectHero: {
      eyebrow: "Project Details",
      category: "Brand identity and web development",
      title: "Unique visual identity to bring in digital market.",
      meta: [
        { label: "Category", value: "Development" },
        { label: "Client", value: "Envato" },
        { label: "Start Date", value: "7 August 2021" },
        { label: "Designer", value: "Ui-ThemeZ" },
      ],
    },
    projectOverview: {
      title:
        "An independent web design and branding agency in Manchester set up in 2010 who care, build relationships, have industry experience, and win awards.",
      statement:
        "We believe a website isn’t just a digital presence — it’s a powerful tool that tells your story.",
      strengths: [
        "Innovations",
        "Excellence",
        "Creativity",
        "Experience",
        "Passion",
        "Competence",
        "Web design",
        "Development",
        "Branding",
      ],
    },
    galleryItems: ["Concept board", "Identity system", "Responsive website", "Campaign rollout"],
    projectNarrative: {
      sectionTitle: "01 - Background",
      paragraphs: [
        "Contained explained my education. Vulgar as hearts by garret. Perceived determine departure explained no forfeited he something an.",
        "New had happen unable uneasy. Drawings can followed improved out sociable not. Earnestly so do instantly pretended.",
      ],
      bullets: ["Social media marketing", "Search engine optimization (seo)", "Public Relations"],
    },
    projectSnapshots: ["Website launch", "Editorial campaign"],
    clientFeedback: {
      heading: "Client's feedback",
      quote:
        "Working with this team was an outstanding experience. Their ability to understand our vision and translate it into a clean, functional design exceeded expectations.",
      person: "Carol Buyers",
      role: "CEO Founder",
    },
  },
  ar: {
    projectHero: {
      eyebrow: "تفاصيل المشروع",
      category: "هوية العلامة وتطوير الويب",
      title: "هوية بصرية فريدة تدخل السوق الرقمي بقوة.",
      meta: [
        { label: "الفئة", value: "التطوير" },
        { label: "العميل", value: "Envato" },
        { label: "تاريخ البدء", value: "7 أغسطس 2021" },
        { label: "المصمم", value: "Ui-ThemeZ" },
      ],
    },
    projectOverview: {
      title:
        "وكالة مستقلة لتصميم الويب والعلامات التجارية في مانشستر تأسست عام 2010، تهتم بالعلاقات، وتملك خبرة صناعية، وتفوز بالجوائز.",
      statement: "نؤمن أن الموقع الإلكتروني ليس مجرد حضور رقمي، بل أداة قوية تروي قصتك.",
      strengths: [
        "الابتكار",
        "التميّز",
        "الإبداع",
        "الخبرة",
        "الشغف",
        "الكفاءة",
        "تصميم الويب",
        "التطوير",
        "العلامة التجارية",
      ],
    },
    galleryItems: ["لوحة المفاهيم", "نظام الهوية", "موقع متجاوب", "إطلاق الحملة"],
    projectNarrative: {
      sectionTitle: "01 - الخلفية",
      paragraphs: [
        "تم توضيح تعليمي. القلوب العامرة من الحظيرة. تم تفسير المغادرة على أنها غير معفوّ عنها بشكل ما.",
        "حدث جديد غير مريح. يمكن أن تتبع الرسومات وتحسّنها، لكنها ليست اجتماعية. وبكل جدية تم الادعاء بذلك فورًا.",
      ],
      bullets: ["التسويق عبر وسائل التواصل", "تحسين محركات البحث (SEO)", "العلاقات العامة"],
    },
    projectSnapshots: ["إطلاق الموقع", "حملة تحريرية"],
    clientFeedback: {
      heading: "آراء العميل",
      quote:
        "كان العمل مع هذا الفريق تجربة رائعة. لقد فاقت قدرتهم على فهم رؤيتنا وترجمتها إلى تصميم نظيف وعملي التوقعات.",
      person: "Carol Buyers",
      role: "المديرة التنفيذية والمؤسسة",
    },
  },
};

export function getProjectDetailsData() {
  return isArabic() ? data.ar : data.en;
}
