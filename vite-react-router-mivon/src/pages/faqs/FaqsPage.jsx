import { useTranslation } from "react-i18next";
import { getFaqsData } from "./faqs.data";

export function FaqsPage() {
  const { t } = useTranslation();
  const { faqsHero, faqItems } = getFaqsData();

  return (
    <div className="stack-24">
      <section className="fq-hero">
        <p className="eyebrow">{faqsHero.eyebrow}</p>
        <h1>{t("faqsTitle")}</h1>
      </section>

      <section className="fq-section">
        <div className="fq-list">
          {faqItems.map((item) => (
            <details key={item.question} className="fq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
