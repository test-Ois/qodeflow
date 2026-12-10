import { CheckIcon } from "./BrandIcons";

export interface PricingCardProps {
  name: string;
  price: string;
  billing: string;
  description: string;
  features: string[];
  ctaLabel: string;
  href: string;
  popular?: boolean;
  inlineBilling?: boolean;
}

export default function PricingCard({
  name,
  price,
  billing,
  description,
  features,
  ctaLabel,
  href,
  popular = false,
  inlineBilling = false,
}: PricingCardProps) {
  return (
    <article className={popular ? "pricing-card pricing-card-popular" : "pricing-card"}>
      <div className="pricing-card-header">
        <div className="pricing-card-title-row">
          <h3>{name}</h3>
          {popular ? <span className="pricing-popular-badge">Most Popular</span> : null}
        </div>
        <div className={inlineBilling ? "pricing-price-row pricing-price-inline" : "pricing-price-row"}>
          <span className="pricing-price">{price}</span>
          <span className="pricing-billing">{billing}</span>
        </div>
        <p className="pricing-card-desc">{description}</p>
      </div>

      <ul className="pricing-features">
        {features.map((feature) => (
          <li key={feature}>
            <CheckIcon className="pricing-check-icon" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={popular ? "button pricing-cta" : "button button-ghost pricing-cta"}
      >
        {ctaLabel} <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
