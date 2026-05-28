import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    pricingHero: {
      eyebrow: "Pricing",
      title: "Discover the perfect plan to power your AI vision.",
    },
    pricingPlans: [
      {
        name: "Starter",
        price: "$9.00",
        period: "Per Month",
        features: [
          "Marketing strategy",
          "Competitive work analysis",
          "Social media share audit",
          "Monthly management",
        ],
      },
      {
        name: "Professional",
        price: "$12.00",
        period: "Per Month",
        features: [
          "Marketing strategy",
          "Competitive work analysis",
          "Social media share audit",
          "Monthly management",
        ],
        featured: true,
      },
      {
        name: "Enterprise",
        price: "$18.00",
        period: "Per Month",
        features: [
          "Marketing strategy",
          "Competitive work analysis",
          "Social media share audit",
          "Monthly management",
        ],
      },
    ],
  },
  ar: {
    pricingHero: {
      eyebrow: "الأسعار",
      title: "اكتشف الخطة المثالية لدعم رؤيتك في الذكاء الاصطناعي.",
    },
    pricingPlans: [
      {
        name: "الأساسية",
        price: "$9.00",
        period: "شهريًا",
        features: [
          "استراتيجية التسويق",
          "تحليل العمل التنافسي",
          "تدقيق المشاركة عبر وسائل التواصل",
          "إدارة شهرية",
        ],
      },
      {
        name: "الاحترافية",
        price: "$12.00",
        period: "شهريًا",
        features: [
          "استراتيجية التسويق",
          "تحليل العمل التنافسي",
          "تدقيق المشاركة عبر وسائل التواصل",
          "إدارة شهرية",
        ],
        featured: true,
      },
      {
        name: "المؤسسية",
        price: "$18.00",
        period: "شهريًا",
        features: [
          "استراتيجية التسويق",
          "تحليل العمل التنافسي",
          "تدقيق المشاركة عبر وسائل التواصل",
          "إدارة شهرية",
        ],
      },
    ],
  },
};

export function getPricingData() {
  return isArabic() ? data.ar : data.en;
}
