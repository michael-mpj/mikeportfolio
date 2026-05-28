import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    aboutHero: {
      eyebrow: "Our Studio",
      title: "We are a design agency built to help business stand out.",
      highlights: ["Brand identity", "Creative direction", "Motion design", "Figma", "Development"],
      description:
        "At the heart of a digital agency's services lies strategic planning and execution tailored to the unique needs and goals of each client.",
    },
    aboutServices: [
      { id: "01", name: "UI/UX Design", bullets: ["UI/UX Design", "Web Development", "Marketing"] },
      {
        id: "02",
        name: "User Research",
        bullets: ["User Interviews", "Product Discovery", "Conversion Analysis"],
      },
      { id: "03", name: "Branding", bullets: ["Brand Strategy", "Visual Identity", "Brand Voice"] },
      {
        id: "04",
        name: "3D & Motion",
        bullets: ["Motion Design", "3D Visuals", "Story-led Content"],
      },
    ],
    teamMembers: [
      { name: "Ehor Vashchuk", role: "Webflow Designer" },
      { name: "Noah Bentley", role: "Product Designer" },
      { name: "Anya Rowe", role: "Brand Strategist" },
    ],
    stats: [
      { value: "60+", label: "Brands launched or rebranded" },
      { value: "97%", label: "Rating by 200k+ clients worldwide" },
      { value: "2k+", label: "Successfully completed projects" },
      { value: "80%", label: "Customers recommend our services" },
    ],
    testimonials: [
      {
        quote:
          "Working with this team was an outstanding experience. Their ability to understand our vision was remarkable.",
        name: "Carol Buyers",
        title: "Project Manager, Buildwave",
      },
      {
        quote: "Awesome! Working with MikeMPJ has transformed our operations.",
        name: "B. Gordon",
        title: "Project Manager, Buildwave",
      },
      { quote: "The team is truly exceptional.", name: "Denis Slavska", title: "CTO, Ailitic" },
    ],
  },
  ar: {
    aboutHero: {
      eyebrow: "استوديو أعمالنا",
      title: "نحن وكالة تصميم صُنعت لمساعدة الأعمال على التميز.",
      highlights: ["هوية العلامة", "التوجيه الإبداعي", "تصميم الحركة", "Figma", "التطوير"],
      description:
        "في قلب خدمات الوكالة الرقمية تكمن خطة استراتيجية وتنفيذ مصممان خصيصًا لاحتياجات وأهداف كل عميل.",
    },
    aboutServices: [
      { id: "01", name: "تصميم UI/UX", bullets: ["تصميم UI/UX", "تطوير الويب", "التسويق"] },
      {
        id: "02",
        name: "بحث المستخدمين",
        bullets: ["مقابلات المستخدمين", "اكتشاف المنتج", "تحليل التحويل"],
      },
      {
        id: "03",
        name: "العلامة التجارية",
        bullets: ["استراتيجية العلامة", "الهوية البصرية", "صوت العلامة"],
      },
      {
        id: "04",
        name: "ثلاثي الأبعاد والحركة",
        bullets: ["تصميم الحركة", "مرئيات 3D", "محتوى قصصي"],
      },
    ],
    teamMembers: [
      { name: "Ehor Vashchuk", role: "مصمم Webflow" },
      { name: "Noah Bentley", role: "مصمم منتجات" },
      { name: "Anya Rowe", role: "استراتيجي علامة" },
    ],
    stats: [
      { value: "60+", label: "علامة تم إطلاقها أو إعادة إطلاقها" },
      { value: "97%", label: "تقييم من 200 ألف+ عميل حول العالم" },
      { value: "2k+", label: "مشروعًا أُنجز بنجاح" },
      { value: "80%", label: "من العملاء يوصون بخدماتنا" },
    ],
    testimonials: [
      {
        quote: "كان العمل مع هذا الفريق تجربة رائعة. كانت قدرتهم على فهم رؤيتنا مميزة حقًا.",
        name: "Carol Buyers",
        title: "مديرة المشروع، Buildwave",
      },
      {
        quote: "مذهل! العمل مع MikeMPJ غيّر طريقة تشغيلنا بالكامل.",
        name: "B. Gordon",
        title: "مدير المشروع، Buildwave",
      },
      { quote: "الفريق استثنائي بحق.", name: "Denis Slavska", title: "المدير التقني، Ailitic" },
    ],
  },
};

export function getAboutData() {
  return isArabic() ? data.ar : data.en;
}
