import { buildWhatsAppUrl } from "./site";

export interface WebsitePackage {
  name: string;
  price: string;
  billing: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
  href: string;
}

export interface AdditionalService {
  title: string;
  startingPrice: string;
  description: string;
  href: string;
}

export interface MaintenancePlan {
  name: string;
  price: string;
  billing: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
  href: string;
}

export const websitePackages: WebsitePackage[] = [
  {
    name: "Starter Website",
    price: "₹14,999",
    billing: "One-time project pricing",
    description: "For individuals, startups and small businesses",
    features: [
      "Up to 5 pages",
      "Responsive website design",
      "Contact form integration",
      "WhatsApp integration",
      "Basic SEO setup",
      "1 revision round",
    ],
    ctaLabel: "Get Started",
    href: buildWhatsAppUrl("Hi Qodeflow, I'm interested in the Starter Website package"),
  },
  {
    name: "Business Website",
    price: "₹34,999",
    billing: "One-time project pricing",
    description: "Designed for growing businesses ready to turn visitors into qualified leads",
    popular: true,
    features: [
      "Up to 10 pages",
      "Custom UI/UX design",
      "Advanced animations and interactions",
      "SEO optimization",
      "Contact and lead generation forms",
      "2 revision rounds",
    ],
    ctaLabel: "Choose Business",
    href: buildWhatsAppUrl("Hi Qodeflow, I'm interested in the Business Website package"),
  },
  {
    name: "Premium Website",
    price: "₹64,999",
    billing: "One-time project pricing",
    description: "Tailored digital flagship with dynamic content control and tuned performance",
    features: [
      "Custom premium website design",
      "Advanced animations and interactions",
      "CMS / Admin panel",
      "Performance optimization",
      "Advanced SEO setup",
      "3 revision rounds",
    ],
    ctaLabel: "Choose Premium",
    href: buildWhatsAppUrl("Hi Qodeflow, I'm interested in the Premium Website package"),
  },
];

export const additionalServices: AdditionalService[] = [
  {
    title: "Landing Page",
    startingPrice: "₹7,999",
    description: "Focused single-page launch experience built for product campaigns and conversions",
    href: buildWhatsAppUrl("Hi Qodeflow, I'd like to discuss the Landing Page service"),
  },
  {
    title: "E-commerce Development",
    startingPrice: "₹49,999",
    description: "Online storefronts with catalog management, checkout flows and payment integration",
    href: buildWhatsAppUrl("Hi Qodeflow, I'd like to discuss E-commerce Development"),
  },
  {
    title: "Custom Software Development",
    startingPrice: "₹74,999",
    description: "Tailored internal tools, operational portals and business workflow applications",
    href: buildWhatsAppUrl("Hi Qodeflow, I'd like to discuss Custom Software Development"),
  },
  {
    title: "SaaS MVP Development",
    startingPrice: "₹1,49,999",
    description: "Core product architecture with user accounts, dashboards and subscription support",
    href: buildWhatsAppUrl("Hi Qodeflow, I'd like to discuss SaaS MVP Development"),
  },
  {
    title: "AI Integration",
    startingPrice: "₹19,999",
    description: "Practical AI assistants, search and intelligent capabilities wired into your product",
    href: buildWhatsAppUrl("Hi Qodeflow, I'd like to discuss AI Integration"),
  },
  {
    title: "AI Automation Workflows",
    startingPrice: "₹14,999",
    description: "Automated lead routing, reporting and repetitive task workflows across your tools",
    href: buildWhatsAppUrl("Hi Qodeflow, I'd like to discuss AI Automation Workflows"),
  },
  {
    title: "UI/UX Design",
    startingPrice: "₹9,999",
    description: "User journeys, wireframes and polished interface systems ready for development",
    href: buildWhatsAppUrl("Hi Qodeflow, I'd like to discuss UI/UX Design"),
  },
  {
    title: "Website Maintenance",
    startingPrice: "₹2,999/month",
    description: "Scheduled updates, health monitoring and ongoing technical reliability",
    href: buildWhatsAppUrl("Hi Qodeflow, I'd like to discuss Website Maintenance"),
  },
];

export const maintenancePlans: MaintenancePlan[] = [
  {
    name: "Basic",
    price: "₹1,499",
    billing: "/month",
    description: "Essential upkeep for live websites needing steady reliability",
    features: [
      "Basic website maintenance",
      "Minor content updates",
      "Routine health checks",
    ],
    ctaLabel: "Choose Basic",
    href: buildWhatsAppUrl("Hi Qodeflow, I'm interested in the Basic maintenance plan"),
  },
  {
    name: "Growth",
    price: "₹2,999",
    billing: "/month",
    description: "Ongoing care and enhancements for active business websites",
    popular: true,
    features: [
      "Regular maintenance",
      "Content and UI updates",
      "Performance monitoring",
      "Technical support",
    ],
    ctaLabel: "Choose Growth",
    href: buildWhatsAppUrl("Hi Qodeflow, I'm interested in the Growth maintenance plan"),
  },
  {
    name: "Premium",
    price: "₹5,999",
    billing: "/month",
    description: "Dedicated priority care for business-critical web products",
    features: [
      "Priority technical support",
      "Regular maintenance and improvements",
      "Performance monitoring",
      "Extended content and UI updates",
    ],
    ctaLabel: "Choose Premium",
    href: buildWhatsAppUrl("Hi Qodeflow, I'm interested in the Premium maintenance plan"),
  },
];

export const customQuoteUrl = buildWhatsAppUrl(
  "Hi Qodeflow Technologies, I'd like a custom project quotation"
);

export const pricingTerms: string[] = [
  "Prices are starting estimates and may change depending on project complexity",
  "Domain, hosting, paid APIs, third-party subscriptions and other external costs are separate unless explicitly included in the proposal",
  "Final scope, deliverables, timeline and pricing will be confirmed before development",
  "Payment milestones and advance payment terms will be mentioned in the project proposal",
  "Additional features outside the agreed scope may require a revised quotation",
];
