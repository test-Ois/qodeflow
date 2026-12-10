import type { Metadata } from "next";
import PricingCard from "../../components/PricingCard";
import {
  additionalServices,
  customQuoteUrl,
  maintenancePlans,
  pricingTerms,
  websitePackages,
} from "../../lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent starting prices for website development, custom software, SaaS MVPs, AI integrations and monthly maintenance plans by Qodeflow Technologies",
};

export default function PricingPage() {
  return (
    <main className="pricing-page">
      <section className="pricing-hero" aria-labelledby="pricing-hero-heading">
        <div className="container">
          <div className="eyebrow">Pricing · Qodeflow Technologies</div>
          <h1 id="pricing-hero-heading">
            Transparent pricing
            <br />
            <span>Built around your goals</span>
          </h1>
          <p className="pricing-hero-description">
            From business websites to intelligent digital products, find the right starting point
            for your next project
          </p>
          <p className="pricing-hero-note">
            Every project is different. Final pricing depends on requirements and scope
          </p>
        </div>
      </section>

      <section className="pricing-packages-section" aria-labelledby="website-packages-heading">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Website development</div>
              <h2 id="website-packages-heading">Website development packages</h2>
            </div>
            <p className="muted">
              One-time project estimates built for clarity, clean engineering and reliable launch
              foundations
            </p>
          </div>

          <div className="pricing-grid">
            {websitePackages.map((pkg) => (
              <PricingCard
                key={pkg.name}
                name={pkg.name}
                price={pkg.price}
                billing={pkg.billing}
                description={pkg.description}
                features={pkg.features}
                ctaLabel={pkg.ctaLabel}
                href={pkg.href}
                popular={pkg.popular}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-services-section" aria-labelledby="additional-services-heading">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Additional services</div>
              <h2 id="additional-services-heading">More ways we can help</h2>
            </div>
            <p className="muted">
              Starting estimates for specialized web platforms, software engineering, UI/UX design
              and AI integrations
            </p>
          </div>

          <div className="pricing-services-grid">
            {additionalServices.map((service) => (
              <article key={service.title} className="pricing-service-row">
                <div className="pricing-service-info">
                  <div className="pricing-service-top">
                    <h3>{service.title}</h3>
                    <span className="pricing-starting-price">
                      Starting at <strong>{service.startingPrice}</strong>
                    </span>
                  </div>
                  <p className="muted">{service.description}</p>
                </div>
                <a
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-ghost pricing-service-cta"
                >
                  Discuss Project <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-maintenance-section" aria-labelledby="maintenance-plans-heading">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Monthly care</div>
              <h2 id="maintenance-plans-heading">Keep your digital products running smoothly</h2>
            </div>
            <p className="muted">
              Exact support scope, response times and monthly update limits are confirmed in the
              maintenance agreement
            </p>
          </div>

          <div className="pricing-grid">
            {maintenancePlans.map((plan) => (
              <PricingCard
                key={plan.name}
                name={plan.name}
                price={plan.price}
                billing={plan.billing}
                description={plan.description}
                features={plan.features}
                ctaLabel={plan.ctaLabel}
                href={plan.href}
                popular={plan.popular}
                inlineBilling
              />
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-custom-cta" aria-labelledby="custom-quote-heading">
        <div className="container">
          <div className="eyebrow">Tailored scope</div>
          <h2 id="custom-quote-heading">Need something more specific?</h2>
          <p className="pricing-custom-description">
            Tell us what you&apos;re building. We&apos;ll understand your requirements and prepare a
            tailored proposal
          </p>
          <a
            href={customQuoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button pricing-custom-button"
          >
            Get a Custom Quote <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="pricing-terms-section" aria-labelledby="pricing-terms-heading">
        <div className="container pricing-terms-container">
          <div className="eyebrow">Pricing terms &amp; transparency</div>
          <h2 id="pricing-terms-heading">Clear expectations before work begins</h2>
          <ul className="pricing-terms-list">
            {pricingTerms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
