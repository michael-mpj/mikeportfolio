import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    contactHero: { eyebrow: "Contact", title: "Have a project in mind? Let’s discuss." },
    contactCards: [
      {
        title: "Address Studio",
        lines: ["206 Mail Parking Nuages", "Los Angeles, California"],
      },
      {
        title: "Mail Support 24/7",
        lines: ["hello@uithemez.marketing", "info@gmail.com"],
      },
      { title: "Phone", lines: ["+0231-889-125", "+324 5678 4321"] },
    ],
  },
  ar: {
    contactHero: { eyebrow: "تواصل معنا", title: "لديك مشروع في ذهنك؟ لنتحدث عنه." },
    contactCards: [
      {
        title: "عنوان الاستوديو",
        lines: ["206 Mail Parking Nuages", "لوس أنجلوس، كاليفورنيا"],
      },
      {
        title: "الدعم عبر البريد 24/7",
        lines: ["hello@uithemez.marketing", "info@gmail.com"],
      },
      { title: "الهاتف", lines: ["+0231-889-125", "+324 5678 4321"] },
    ],
  },
};

export function getContactData() {
  return isArabic() ? data.ar : data.en;
}
