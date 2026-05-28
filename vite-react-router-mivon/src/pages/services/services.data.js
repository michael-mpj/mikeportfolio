import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    servicesHero: {
      eyebrow: "Our Services",
      title: "We design experiences that are beautiful & functional.",
      stats: [
        { value: "2k+", label: "Successfully completed projects" },
        { value: "80%", label: "Customers recommend our services" },
      ],
    },
    capabilities: [
      {
        id: "tab-1",
        title: "Product design",
        summary:
          "Tailored product design services that empower modern teams to ship clear, confident user experiences.",
      },
      {
        id: "tab-2",
        title: "Web design",
        summary:
          "Conversion-focused web interfaces that balance visual craft with scalable UX systems.",
      },
      {
        id: "tab-3",
        title: "SEO & Marketing",
        summary:
          "Growth-ready search and marketing foundations that improve visibility and qualified traffic.",
      },
      {
        id: "tab-4",
        title: "Branding",
        summary:
          "Positioning, visual language, and messaging that give brands a durable competitive edge.",
      },
    ],
    serviceCards: [
      {
        code: "001",
        title: "Digital Marketing",
        description:
          "Maximise your online presence with performance-driven digital marketing services.",
        tags: ["SEO", "Marketing Automation", "Digital Strategy", "Email Marketing"],
      },
      {
        code: "002",
        title: "Product Design",
        description: "Digital designs that help brands move faster and convert better.",
        tags: ["Brand Identity", "Graphic Design", "Creative Direction"],
      },
      {
        code: "003",
        title: "Branding Strategy",
        description:
          "Identity systems and strategic guidance that align business goals with brand expression.",
        tags: ["Mobile App", "Brand Identity", "Digital Strategy"],
      },
      {
        code: "004",
        title: "Search Engine Optimization",
        description:
          "Technical and content SEO frameworks that improve discoverability and sustained rankings.",
        tags: ["SEO", "Marketing Automation", "Digital Strategy", "Email Marketing"],
      },
    ],
    servicesTestimonials: [
      {
        quote:
          "Working with this team was an outstanding experience. They quickly understood our vision.",
        name: "Carol Buyers",
        role: "Project Manager, Buildwave",
      },
      {
        quote: "Awesome! Working with MikeMPJ has transformed our operations.",
        name: "B. Gordon",
        role: "Project Manager, Buildwave",
      },
      { quote: "The team is truly exceptional.", name: "Denis Slavska", role: "CTO, Ailitic" },
    ],
  },
  ar: {
    servicesHero: {
      eyebrow: "خدماتنا",
      title: "نصمّم تجارب جميلة وعملية في الوقت نفسه.",
      stats: [
        { value: "2k+", label: "مشروعًا أُنجز بنجاح" },
        { value: "80%", label: "من العملاء يوصون بخدماتنا" },
      ],
    },
    capabilities: [
      {
        id: "tab-1",
        title: "تصميم المنتجات",
        summary:
          "خدمات تصميم منتجات مخصّصة تمكّن الفرق الحديثة من إطلاق تجارب مستخدم واضحة وواثقة.",
      },
      {
        id: "tab-2",
        title: "تصميم الويب",
        summary: "واجهات ويب تركّز على التحويل وتوازن بين الإبداع البصري وأنظمة UX القابلة للتوسع.",
      },
      {
        id: "tab-3",
        title: "SEO والتسويق",
        summary: "أسس جاهزة للنمو في البحث والتسويق تحسّن الظهور وتجذب زيارات مؤهلة.",
      },
      {
        id: "tab-4",
        title: "العلامة التجارية",
        summary:
          "التموضع واللغة البصرية والرسائل التي تمنح العلامات التجارية أفضلية تنافسية مستدامة.",
      },
    ],
    serviceCards: [
      {
        code: "001",
        title: "التسويق الرقمي",
        description: "عزّز حضورك الرقمي عبر خدمات تسويق مدفوعة بالأداء.",
        tags: ["SEO", "أتمتة التسويق", "الاستراتيجية الرقمية", "التسويق عبر البريد"],
      },
      {
        code: "002",
        title: "تصميم المنتجات",
        description: "تصاميم رقمية تساعد العلامات التجارية على التحرك أسرع والتحويل بشكل أفضل.",
        tags: ["هوية العلامة", "التصميم الجرافيكي", "التوجيه الإبداعي"],
      },
      {
        code: "003",
        title: "استراتيجية العلامة",
        description: "أنظمة هوية وتوجيه استراتيجي ينسّق أهداف العمل مع تعبير العلامة التجارية.",
        tags: ["تطبيق جوّال", "هوية العلامة", "الاستراتيجية الرقمية"],
      },
      {
        code: "004",
        title: "تحسين محركات البحث",
        description: "أُطر SEO تقنية ومحتوى تحسّن قابلية الاكتشاف وتدعم الترتيب المستدام.",
        tags: ["SEO", "أتمتة التسويق", "الاستراتيجية الرقمية", "التسويق عبر البريد"],
      },
    ],
    servicesTestimonials: [
      {
        quote: "كان العمل مع هذا الفريق تجربة مميزة للغاية. لقد فهموا رؤيتنا بسرعة.",
        name: "Carol Buyers",
        role: "مديرة المشروع، Buildwave",
      },
      {
        quote: "مذهل! العمل مع MikeMPJ غيّر عملياتنا بالكامل.",
        name: "B. Gordon",
        role: "مدير المشروع، Buildwave",
      },
      { quote: "الفريق استثنائي بحق.", name: "Denis Slavska", role: "المدير التقني، Ailitic" },
    ],
  },
};

export function getServicesData() {
  return isArabic() ? data.ar : data.en;
}
