import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getPricingData } from "./pricing.data";

export function PricingPage() {
  const { t } = useTranslation();
  const { pricingHero, pricingPlans } = getPricingData();

  return (
    <div className="stack-24">
      <section className="pr-hero">
        <p className="eyebrow">{pricingHero.eyebrow}</p>
        <h1>{pricingHero.title}</h1>
      </section>

      <section className="pr-section">
        <div className="pr-grid pr-grid-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`pr-card ${plan.featured ? "pr-featured" : ""}`.trim()}
            >
              <h3>{plan.name}</h3>
              <p className="pr-price">{plan.price}</p>
              <p className="pr-period">{plan.period}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link to="/pages/contact" className="button">
                {t("pricingJoinPlan")}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
