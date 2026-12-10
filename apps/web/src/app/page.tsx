import Link from "next/link";
import { MailIcon, WhatsAppIcon } from "../components/BrandIcons";
import HeroGalaxy from "../components/HeroGalaxy";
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
    <section className="hero">
      <HeroGalaxy />
      <div className="container hero-content">
      <div className="eyebrow">Software development · Digital solutions</div>
      <h1>Engineering<br/><span>what’s next</span></h1>
      <div className="hero-bottom"><p className="muted">We turn ambitious ideas into reliable digital products. From custom web platforms to intelligent software, we build technology that moves businesses forward</p><a className="button" href="#work">Explore our work <span aria-hidden>↓</span></a></div>
      </div>
    </section>
    <section id="work" className="work-section"><div className="container">
      <div className="section-heading"><div><div className="eyebrow">Selected work</div><h2>Built with purpose</h2></div><p className="muted">A selection of client work and an active product engagement. More case studies will be added as projects are approved for publication</p></div>
      <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.name}>
        <div className="project-image"><img src={project.image} alt={project.alt} loading="lazy" decoding="async" sizes="(max-width: 460px) 100vw, (max-width: 760px) 50vw, 33vw"/></div>
        <div className="project-content"><div className="project-meta"><span className={project.status === "Ongoing" ? "status status-ongoing" : "status"}>{project.status}</span><span className="eyebrow">{project.category}</span></div>
          <h3>{project.name}</h3><div className="project-client">{project.client}</div><p className="muted project-description">{project.description}</p>
          <div className="project-tags">{project.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
        </div>
      </article>)}</div>
    </div></section>
    <section id="services" className="services-section"><div className="container"><div className="eyebrow">What we do</div><h2 className="large-heading">Technology shaped around real business needs</h2>
      <div className="service-grid">{services.map(s=><article className="service-item" key={s.title}><div className="service-image"><img src={s.image} alt={s.alt} loading="lazy" decoding="async" sizes="(max-width: 760px) 100vw, 50vw" /></div><h3>{s.title}</h3><p className="muted">{s.text}</p><div className="service-detail">{s.detail}</div></article>)}</div>
    </div></section>
    <section id="approach" className="container approach-section"><div className="eyebrow">A thoughtful process</div><div className="approach-grid"><h2>Clear thinking<br/>Careful building</h2><p className="muted">Good software starts with understanding the problem. We discover what matters, define the right solution, build with care and keep improving after launch</p></div></section>
    <section id="pricing" className="pricing-overview-section" aria-labelledby="pricing-overview-heading"><div className="container"><div className="pricing-overview-header"><div><div className="eyebrow">Transparent pricing</div><h2 id="pricing-overview-heading">Thoughtful solutions, clear pricing</h2></div><p className="muted">Flexible starting points for businesses at every stage. Final pricing depends on your requirements and project scope</p></div><div className="pricing-preview-grid">{pricingPreviews.map((item) => (<article className="pricing-preview-card" key={item.title}><h3>{item.title}</h3><p className="pricing-preview-price">{item.price}</p></article>))}</div><div className="pricing-overview-actions"><Link href="/pricing" className="pricing-overview-link">View all pricing <span aria-hidden="true">→</span></Link></div></div></section>
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div className="contact-intro">
          <h2 id="contact-heading">
            Have an idea?
            <br />
            <span>Let’s make it real</span>
          </h2>
          <p className="contact-supporting">
            From the first conversation to the final launch, we help turn ambitious ideas into
            reliable digital products
          </p>
          <div className="contact-actions">
            <a
              className="button"
              href={siteConfig.whatsappConversationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-ghost" href={`mailto:${siteConfig.email}`}>
              Send an email <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="contact-channels-panel" aria-label="Direct contact channels">
          <a
            className="contact-option-link"
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-option-icon-wrap">
              <WhatsAppIcon className="contact-option-icon" />
            </span>
            <span className="contact-option-meta">
              <span className="contact-option-label">WhatsApp</span>
              <span className="contact-option-value">{siteConfig.contactPhone}</span>
            </span>
            <span className="contact-option-arrow" aria-hidden="true">↗</span>
          </a>

          <a className="contact-option-link" href={`mailto:${siteConfig.email}`}>
            <span className="contact-option-icon-wrap">
              <MailIcon className="contact-option-icon" />
            </span>
            <span className="contact-option-meta">
              <span className="contact-option-label">Email</span>
              <span className="contact-option-value">{siteConfig.email}</span>
            </span>
            <span className="contact-option-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  </main>;
}
