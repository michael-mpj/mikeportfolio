import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    heroData: {
      eyebrow: "Main Home",
      title: "Blending creativity & strategy to build brands & design websites.",
      subtitle:
        "We build brands that shape places and move people. We partner with bold thinkers who see design as a catalyst for change.",
      ctas: [
        { label: "Know More", to: "/pages/about" },
        { label: "See Services", to: "/pages/services" },
      ],
    },
    serviceData: [
      {
        title: "Branding Design & Identity",
        description:
          "Build memorable brand systems that stay consistent across product, web, and campaigns.",
      },
      {
        title: "Website & Digital Design",
        description:
          "Design user-first digital experiences with clear information architecture and visual depth.",
      },
      {
        title: "Strategy & Bold Consulting",
        description: "Connect business goals to practical creative direction and execution.",
      },
    ],
    projectData: [
      { name: "Stellantis", tags: ["Design", "Marketing"] },
      { name: "Stellar Tech", tags: ["Design", "Branding"] },
      { name: "Salesforce AI", tags: ["Design", "Marketing"] },
      { name: "Atelier Lapsa", tags: ["3D", "Motion"] },
    ],
    metricsData: [
      { label: "Client Reviews", value: "4.9" },
      { label: "Product Launch", value: "2k+" },
      { label: "Ready Team Mates", value: "35+" },
    ],
  },
  ar: {
    heroData: {
      eyebrow: "الصفحة الرئيسية",
      title: "نمزج الإبداع بالاستراتيجية لبناء العلامات التجارية وتصميم المواقع.",
      subtitle:
        "نصنع علامات تجارية تصنع المكان وتحرّك الناس. نتعاون مع المفكرين الجريئين الذين يرون التصميم محفّزًا للتغيير.",
      ctas: [
        { label: "اعرف المزيد", to: "/pages/about" },
        { label: "استعرض الخدمات", to: "/pages/services" },
      ],
    },
    serviceData: [
      {
        title: "تصميم الهوية والعلامة التجارية",
        description:
          "ابنِ أنظمة علامة تجارية لا تُنسى وتحافظ على الاتساق عبر المنتج والويب والحملات.",
      },
      {
        title: "تصميم المواقع والتجارب الرقمية",
        description: "صمّم تجارب رقمية تضع المستخدم أولًا مع بنية معلومات واضحة وعمق بصري.",
      },
      {
        title: "الاستراتيجية والاستشارات الجريئة",
        description: "اربط أهداف العمل بتوجيه إبداعي عملي وتنفيذ واضح.",
      },
    ],
    projectData: [
      { name: "Stellantis", tags: ["التصميم", "التسويق"] },
      { name: "Stellar Tech", tags: ["التصميم", "الهوية"] },
      { name: "Salesforce AI", tags: ["التصميم", "التسويق"] },
      { name: "Atelier Lapsa", tags: ["ثلاثي الأبعاد", "الحركة"] },
    ],
    metricsData: [
      { label: "آراء العملاء", value: "4.9" },
      { label: "إطلاق المنتجات", value: "2k+" },
      { label: "أعضاء فريق جاهزون", value: "35+" },
    ],
  },
};

export function getHomeMainData() {
  return isArabic() ? data.ar : data.en;
}
