import i18next from "i18next";

const isArabic = () => (i18next.resolvedLanguage || i18next.language || "").startsWith("ar");

const data = {
  en: {
    faqsHero: { eyebrow: "FAQs", title: "Ask & Question." },
    faqItems: [
      {
        question: "Why choose this agency instead of a full-time designer?",
        answer:
          "We provide a multidisciplinary team, faster turnaround, and flexible capacity without long-term hiring overhead.",
      },
      {
        question: "How fast is your design delivery?",
        answer:
          "Most design tasks are delivered in 2-3 business days while maintaining production-grade quality.",
      },
      {
        question: "What does your process look like?",
        answer:
          "We follow a clear discovery → concept → iteration → delivery process with transparent checkpoints.",
      },
      {
        question: "How do we request a new design task?",
        answer:
          "You can submit requests through your dedicated channel and we triage by impact and urgency.",
      },
      {
        question: "Which tools do you design in?",
        answer:
          "We primarily use Figma and Adobe tools depending on product, brand, and motion requirements.",
      },
    ],
  },
  ar: {
    faqsHero: { eyebrow: "الأسئلة الشائعة", title: "سؤال وجواب." },
    faqItems: [
      {
        question: "لماذا أختار هذه الوكالة بدلًا من مصمم بدوام كامل؟",
        answer:
          "نوفّر فريقًا متعدد التخصصات، وسرعة في التسليم، وقدرة مرنة دون عبء التوظيف طويل الأجل.",
      },
      {
        question: "ما مدى سرعة تسليم التصميم؟",
        answer: "تُسلَّم معظم مهام التصميم خلال 2-3 أيام عمل مع الحفاظ على جودة إنتاجية عالية.",
      },
      {
        question: "كيف تبدو عمليتكم؟",
        answer: "نتبع عملية واضحة: اكتشاف → فكرة → تحسين → تسليم، مع نقاط مراجعة شفافة.",
      },
      {
        question: "كيف نطلب مهمة تصميم جديدة؟",
        answer:
          "يمكنك إرسال الطلبات عبر القناة المخصّصة لك، ونقوم بفرزها حسب الأثر والسرعة المطلوبة.",
      },
      {
        question: "ما الأدوات التي تعملون بها؟",
        answer: "نعمل أساسًا على Figma وأدوات Adobe وفقًا لمتطلبات المنتج والعلامة والحركة.",
      },
    ],
  },
};

export function getFaqsData() {
  return isArabic() ? data.ar : data.en;
}
