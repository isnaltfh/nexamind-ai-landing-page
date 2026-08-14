import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

import Container from "../common/Container";
import { pricingPlans } from "../../data/pricing";

function Pricing() {
  const [billingCycle, setBillingCycle] = useState("monthly");

  return (
    <section
      className="pricing"
      id="pricing"
    >
      <Container>
        <div className="pricing-heading">
          <span className="section-label">
            FLEXIBLE PLANS
          </span>

          <h2>
            Start simple.
            <span> Scale when you're ready.</span>
          </h2>

          <p>
            Choose a plan designed for individuals,
            growing teams, and modern organizations.
          </p>

          <div className="billing-toggle">
            <button
              type="button"
              className={
                billingCycle === "monthly"
                  ? "billing-button active"
                  : "billing-button"
              }
              onClick={() => setBillingCycle("monthly")}
            >
              Monthly
            </button>

            <button
              type="button"
              className={
                billingCycle === "yearly"
                  ? "billing-button active"
                  : "billing-button"
              }
              onClick={() => setBillingCycle("yearly")}
            >
              Yearly
              <span>Save 20%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan) => {
            const price =
              billingCycle === "monthly"
                ? plan.monthlyPrice
                : plan.yearlyPrice;

            return (
              <article
                className={
                  plan.popular
                    ? "pricing-card popular"
                    : "pricing-card"
                }
                key={plan.name}
              >
                {plan.popular && (
                  <div className="popular-badge">
                    <Sparkles size={14} />
                    Most Popular
                  </div>
                )}

                <div className="pricing-card-header">
                  <h3>{plan.name}</h3>

                  <p>{plan.description}</p>
                </div>

                <div className="pricing-price">
                  {price === 0 ? (
                    <strong>Free</strong>
                  ) : (
                    <>
                      <span>$</span>

                      <strong>
                        {price}
                      </strong>

                      <small>
                        / month
                      </small>
                    </>
                  )}
                </div>

                {billingCycle === "yearly" && price !== 0 && (
                  <p className="yearly-note">
                    Billed annually
                  </p>
                )}

                <a
                  href="#cta"
                  className={
                    plan.popular
                      ? "pricing-button primary"
                      : "pricing-button"
                  }
                >
                  {plan.buttonText}
                </a>

                <div className="pricing-divider"></div>

                <span className="pricing-includes">
                  What's included
                </span>

                <ul className="pricing-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span>
                        <Check size={15} />
                      </span>

                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="pricing-demo-note">
          Pricing and plan details are conceptual content
          created for this portfolio project.
        </p>
      </Container>
    </section>
  );
}

export default Pricing;