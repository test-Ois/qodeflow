import Link from "next/link";
import HeroGalaxy from "../components/HeroGalaxy";
import RotatingHeroHeadline from "../components/RotatingHeroHeadline";
import ScrollReveal from "../components/ScrollReveal";
import { siteConfig } from "../lib/site";

const pricingPreviews = [
  { title: "Website Development", price: "Starting at ₹15,000" },
  { title: "Custom Software", price: "Starting at ₹40,000" },
  { title: "SaaS Development", price: "Starting at ₹60,000" },
];

const services = [
  { title: "Website development", text: "High-performance websites and responsive web applications built to turn visitors into customers. We focus on speed, accessibility, SEO foundations and clear user journeys", detail: "From landing pages to full-scale business platforms", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=720&q=62", alt: "Developer workspace with laptop and code" },
  { title: "Custom software", text: "Software shaped around the way your business actually works. We build secure internal tools, portals and workflow systems that cut manual effort and connect teams", detail: "Purpose-built tools for practical business outcomes", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=720&q=62", alt: "Technology team collaborating around computers" },
  { title: "SaaS development", text: "We turn product ideas into dependable SaaS platforms with thoughtful architecture, user accounts, subscriptions, dashboards and room to scale", detail: "From MVP validation to scalable product engineering", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=720&q=62", alt: "Analytics dashboard on a laptop screen" },
  { title: "AI & automation", text: "Simplify repetitive work with practical AI integrations and workflow automation. We connect business systems, structure information and build assistants around real use cases", detail: "Less repetitive work and more time for what matters", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=720&q=62", alt: "Abstract artificial intelligence technology visual" },
  { title: "UI/UX design", text: "We design intuitive digital experiences that balance clarity, accessibility and brand character, then translate those designs into polished interfaces", detail: "Research, wireframes, prototypes and interface design", image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=720&q=62", alt: "Creative interface and visual design workspace" },
  { title: "Maintenance & support", text: "Keep your digital products dependable after launch with updates, performance improvements, bug fixes, monitoring and ongoing technical support", detail: "Continuous care for products your business relies on", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=720&q=62", alt: "Professional working at a laptop in a modern workspace" },
];

const projects = [
  {
    name: "Al-Umeed Foundation",
    client: "Khondha · AUF-K",
    status: "Client project",
    category: "Community · Non-profit",
    image: "/projects/al-umeed-foundation.svg",
    alt: "Al-Umeed Foundation website concept shown on desktop and mobile screens",
    description: "A community platform supporting village welfare, youth initiatives, local participation and transparent contributions",
    features: ["Community platform", "Donor engagement", "Financial transparency", "Responsive web"],
  },
  {
    name: "IEA Workforce",
    client: "Iqbal Electrical Automation",
    status: "Ongoing",
    category: "Industrial · HRMS",
    image: "/projects/iea-workforce.svg",
    alt: "IEA Workforce HRMS dashboard and employee portal concept on desktop and mobile",
    description: "A workforce management platform for industrial and electrical project operations that brings employee administration and field workflows into one system",
    features: ["Employee management", "Attendance & geofencing", "Site management", "Payroll", "Reports"],
  },
];

export default function Home() {
  return <main>
    <ScrollReveal />
    <section className="hero">
      <HeroGalaxy />
      <div className="container hero-content">
      <div className="eyebrow">Software development · Digital solutions</div>
      <RotatingHeroHeadline />
      <div className="hero-bottom">
        <p className="muted">We create reliable digital products through thoughtful design and modern engineering</p>
        <Link href="#work" className="hero-explore-link">Explore QodeFlow <span aria-hidden="true" style={{ animation: "none", transform: "none" }}>↓</span></Link>
      </div>
      </div>
    </section>
    <section id="work" className="work-section"><div className="container">
      <div className="section-heading" data-scroll-reveal><div><div className="eyebrow">Selected work</div><h2>Built with purpose</h2></div><p className="muted">A selection of client work and an active product engagement. More case studies will be added as projects are approved for publication</p></div>
      <div className="project-grid" data-reveal-stagger>{projects.map((project) => <article className="project-card" data-scroll-reveal key={project.name}>
        <div className="project-image"><img src={project.image} alt={project.alt} loading="lazy" decoding="async" sizes="(max-width: 460px) 100vw, (max-width: 760px) 50vw, 33vw"/></div>
        <div className="project-content"><div className="project-meta"><span className={project.status === "Ongoing" ? "status status-ongoing" : "status"}>{project.status}</span><span className="eyebrow">{project.category}</span></div>
          <h3>{project.name}</h3><div className="project-client">{project.client}</div><p className="muted project-description">{project.description}</p>
          <div className="project-tags">{project.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
        </div>
      </article>)}</div>
    </div></section>
    <section id="services" className="services-section"><div className="container"><div className="eyebrow" data-scroll-reveal>What we do</div><h2 className="large-heading" data-scroll-reveal>Technology shaped around real business needs</h2>
      <div className="service-grid" data-reveal-stagger>{services.map(s=><article className="service-item" data-scroll-reveal key={s.title}><div className="service-image"><img src={s.image} alt={s.alt} loading="lazy" decoding="async" sizes="(max-width: 760px) 100vw, 50vw" /></div><h3>{s.title}</h3><p className="muted">{s.text}</p><div className="service-detail">{s.detail}</div></article>)}</div>
    </div></section>
    <section id="approach" className="container approach-section"><div className="eyebrow" data-scroll-reveal>A thoughtful process</div><div className="approach-grid" data-scroll-reveal><h2>Clear thinking<br/>Careful building</h2><p className="muted">Good software starts with understanding the problem. We discover what matters, define the right solution, build with care and keep improving after launch</p></div></section>
    <section id="pricing" className="pricing-overview-section" aria-labelledby="pricing-overview-heading">
      <div className="container">
        <div className="pricing-overview-kicker" data-scroll-reveal><span>PROJECT INVESTMENT</span><span>BUILT AROUND YOUR GOALS</span></div>
        <div className="pricing-overview-header" data-scroll-reveal>
          <div><div className="eyebrow">SERVICES &amp; STARTING PRICES</div><h2 id="pricing-overview-heading">Thoughtful solutions<br /><span>Clear pricing</span></h2></div>
          <p className="muted">Flexible starting points for businesses at every stage, with the scope shaped around what you actually need</p>
        </div>
        <div className="pricing-preview-grid" data-reveal-stagger>
          {pricingPreviews.map((item, index) => (
            <article className={`pricing-preview-card pricing-preview-card-${index + 1}`} data-scroll-reveal key={item.title}>
              <div className="pricing-preview-card-top"><span>QODEFLOW SERVICES</span><span aria-hidden="true">↗</span></div>
              <div className="pricing-preview-card-body"><h3>{item.title}</h3><p className="pricing-preview-price"><small>Starting at</small>{item.price.replace("Starting at ", "")}</p></div>
              <div className="pricing-preview-card-bottom"><span>{["Web experiences","Built around your workflow","Products made to scale"][index]}</span><span className="pricing-preview-line" /></div>
            </article>
          ))}
        </div>
        <div className="pricing-overview-actions" data-scroll-reveal><Link href="/pricing" className="pricing-overview-link">Explore all pricing <span aria-hidden="true">↗</span></Link></div>
      </div>
    </section>
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container contact-shell" data-scroll-reveal>
        <div className="contact-eyebrow">QODEFLOW <span>—</span> LET’S TALK</div>
        <h2 id="contact-heading">Have an idea?<br /><span>Let’s make it happen</span></h2>
        <p className="contact-supporting">Have a project in mind? Let’s discuss your vision and turn it into a reliable digital experience</p>
        <div className="contact-actions" data-reveal-stagger>
          <a data-scroll-reveal className="contact-action contact-action-primary" href={siteConfig.whatsappConversationUrl} target="_blank" rel="noopener noreferrer">
            <span><strong>Start a conversation</strong><small>Let’s discuss your project</small></span><span className="contact-action-arrow" aria-hidden="true">↗</span>
          </a>
          <a data-scroll-reveal className="contact-action contact-action-secondary" href={`mailto:${siteConfig.email}`}>
            <span><strong>Send an email</strong><small>Share your requirements</small></span><span className="contact-action-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  </main>;
}
