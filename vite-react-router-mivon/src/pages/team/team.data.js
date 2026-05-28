import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    teamHero: { eyebrow: "Our Team", title: "Modern design create timeless brand identities." },
    teamMembers: [
      { name: "Ehor Vashchuk", role: "Webflow Designer" },
      { name: "Noah Bentley", role: "Product Designer" },
      { name: "Maya Chen", role: "Creative Strategist" },
      { name: "Elena Costa", role: "Art Director" },
      { name: "Ravi Singh", role: "Frontend Engineer" },
      { name: "Ava Kim", role: "Brand Designer" },
    ],
    teamStats: [
      { value: "60+", label: "Brands launched or rebranded" },
      { value: "97%", label: "Rating by 200k+ clients worldwide" },
      { value: "2k+", label: "Successfully completed projects" },
      { value: "80%", label: "Customers recommend our services" },
    ],
  },
  ar: {
    teamHero: { eyebrow: "فريقنا", title: "تصميم عصري يخلق هويات علامة خالدة." },
    teamMembers: [
      { name: "Ehor Vashchuk", role: "مصمم Webflow" },
      { name: "Noah Bentley", role: "مصمم منتجات" },
      { name: "Maya Chen", role: "استراتيجي إبداعي" },
      { name: "Elena Costa", role: "مديرة فنية" },
      { name: "Ravi Singh", role: "مهندس واجهات أمامية" },
      { name: "Ava Kim", role: "مصممة علامة" },
    ],
    teamStats: [
      { value: "60+", label: "علامات تم إطلاقها أو إعادة إطلاقها" },
      { value: "97%", label: "تقييم من 200 ألف+ عميل حول العالم" },
      { value: "2k+", label: "مشروعًا أُنجز بنجاح" },
      { value: "80%", label: "من العملاء يوصون بخدماتنا" },
    ],
  },
};

export function getTeamData() {
  return isArabic() ? data.ar : data.en;
}
