import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getContactData } from "./contact.data";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useTranslation();
  const { contactCards, contactHero } = getContactData();

  return (
    <div className="stack-24">
      <section className="ct-hero">
        <p className="eyebrow">{t("contactHeroEyebrow")}</p>
        <h1>{t("contactHeroTitle")}</h1>
      </section>

      <section className="ct-section">
        <div className="ct-grid ct-grid-3">
          {contactCards.map((card) => (
            <article key={card.title} className="ct-card">
              <h3>{card.title}</h3>
              {card.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="ct-section">
        <form
          className="ct-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <input type="text" placeholder={t("contactFormName")} required />
          <input type="email" placeholder={t("contactFormEmail")} required />
          <input type="text" placeholder={t("contactFormSubject")} />
          <textarea rows="4" placeholder={t("contactFormMessage")} required />
          <button type="submit" className="button">
            {t("contactFormButton")}
          </button>
        </form>
        {submitted ? <p className="ct-success">{t("contactThanks")}</p> : null}
      </section>
    </div>
  );
}
