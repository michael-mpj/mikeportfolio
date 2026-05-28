import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    blogListHero: {
      eyebrow: "Our Blogs",
      title: "Modern design create timeless brand identities.",
    },
    blogPosts: [
      {
        id: "digital-marketing-strategies",
        category: "Design",
        author: "Ethan Richards",
        date: "29 August",
        title: "The top Digital Marketing strategies for business growth",
        excerpt:
          "A practical breakdown of campaigns, messaging, and conversion loops that move marketing from busywork to measurable growth.",
      },
      {
        id: "concept-to-launch",
        category: "Design",
        author: "Ethan Richards",
        date: "29 August",
        title: "From Concept to Launch: The Journey of a Successful Website",
        excerpt:
          "How discovery, UX architecture, and iterative shipping turn raw ideas into production-ready digital products.",
      },
      {
        id: "digital-marketing-tech",
        category: "Tech",
        author: "Ethan Richards",
        date: "29 August",
        title: "Navigating the Complexities of Digital Marketing in the Tech Industry",
        excerpt:
          "Clear methods for tackling noisy channels, long buying cycles, and performance tracking in technical markets.",
      },
    ],
    blogCategories: [
      { label: "Business", count: 33 },
      { label: "Lifestyle", count: 5 },
      { label: "Creative", count: 28 },
      { label: "WordPress", count: 17 },
      { label: "Design", count: 45 },
    ],
    blogDetail: {
      eyebrow: "Tech",
      title: "Network of wormholes colonies extraordinary claims require.",
      author: "Ui-ThemeZ",
      published: "August 6, 2021",
      comments: 2,
      paragraphs: [
        "A new report said earlier this week that Apple is working on a brand new laptop, pushing the Air line toward larger screens and broader utility.",
        "However, Apple might not include it in the Air series when it launches. The 15-inch model is expected in a later cycle with deliberate timing.",
        "The bigger takeaway is strategic: form factor decisions are often product-positioning decisions, not purely engineering constraints.",
      ],
      tags: ["Tech", "Ui-ThemeZ"],
    },
  },
  ar: {
    blogListHero: { eyebrow: "مدوناتنا", title: "تصميم عصري يخلق هويات علامة خالدة." },
    blogPosts: [
      {
        id: "digital-marketing-strategies",
        category: "تصميم",
        author: "Ethan Richards",
        date: "29 أغسطس",
        title: "أفضل استراتيجيات التسويق الرقمي لنمو الأعمال",
        excerpt:
          "تفكيك عملي للحملات والرسائل ومسارات التحويل التي تنقل التسويق من أعمال روتينية إلى نمو قابل للقياس.",
      },
      {
        id: "concept-to-launch",
        category: "تصميم",
        author: "Ethan Richards",
        date: "29 أغسطس",
        title: "من الفكرة إلى الإطلاق: رحلة موقع ناجح",
        excerpt:
          "كيف يحوّل الاكتشاف وبنية UX والشحن المتكرر الأفكار الخام إلى منتجات رقمية جاهزة للإنتاج.",
      },
      {
        id: "digital-marketing-tech",
        category: "تقنية",
        author: "Ethan Richards",
        date: "29 أغسطس",
        title: "التعامل مع تعقيدات التسويق الرقمي في قطاع التقنية",
        excerpt:
          "أساليب واضحة للتعامل مع القنوات المزدحمة، ودورات الشراء الطويلة، وتتبع الأداء في الأسواق التقنية.",
      },
    ],
    blogCategories: [
      { label: "الأعمال", count: 33 },
      { label: "نمط الحياة", count: 5 },
      { label: "إبداعي", count: 28 },
      { label: "WordPress", count: 17 },
      { label: "التصميم", count: 45 },
    ],
    blogDetail: {
      eyebrow: "تقنية",
      title: "شبكة من الثقوب الدودية ومستعمرات تدّعي المستحيل.",
      author: "Ui-ThemeZ",
      published: "6 أغسطس 2021",
      comments: 2,
      paragraphs: [
        "ذكر تقرير جديد هذا الأسبوع أن Apple تعمل على حاسوب محمول جديد، دافعةً خط Air نحو شاشات أكبر واستخدام أوسع.",
        "ومع ذلك، قد لا تضعه Apple ضمن سلسلة Air عند الإطلاق. ومن المتوقع أن يأتي نموذج 15 بوصة في دورة لاحقة بتوقيت محسوب.",
        "والخلاصة الأهم استراتيجية: قرارات الشكل غالبًا ما تكون قرارات تموضع للمنتج، لا مجرد قيود هندسية.",
      ],
      tags: ["تقنية", "Ui-ThemeZ"],
    },
  },
};

export function getBlogData() {
  return isArabic() ? data.ar : data.en;
}
