import HeroMesh from "../components/HeroMesh";

const services = [
  { number: "01", title: "Website development", text: "High-performance websites and responsive web applications designed to turn visitors into customers. We focus on speed, accessibility, SEO foundations and clear user journeys.", detail: "From landing pages to full-scale business platforms.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85", alt: "Developer workspace with laptop and code" },
  { number: "02", title: "Custom software", text: "Software shaped around the way your business actually works. We build secure internal tools, portals and workflow systems that reduce manual effort and connect teams.", detail: "Purpose-built tools. Practical business outcomes.", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85", alt: "Technology team collaborating around computers" },
  { number: "03", title: "SaaS development", text: "We help turn product ideas into dependable SaaS platforms, with thoughtful architecture, user accounts, subscriptions, dashboards and room to scale.", detail: "From MVP validation to scalable product engineering.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85", alt: "Analytics dashboard on a laptop screen" },
  { number: "04", title: "AI & automation", text: "Make repetitive work simpler with useful AI integrations and workflow automation. We connect business systems, structure information and build assistants around real use cases.", detail: "Less repetitive work. More time for meaningful work.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85", alt: "Abstract artificial intelligence technology visual" },
  { number: "05", title: "UI/UX design", text: "We design intuitive digital experiences that balance clarity, accessibility and brand character, then translate those designs into polished interfaces.", detail: "Research, wireframes, prototypes and interface design.", image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85", alt: "Creative interface and visual design workspace" },
  { number: "06", title: "Maintenance & support", text: "Keep your digital products dependable after launch with updates, performance improvements, bug fixes, monitoring and ongoing technical support.", detail: "Continuous care for products your business relies on.", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85", alt: "Professional working at a laptop in a modern workspace" },
];

const projects = [
  {
    name: "Al-Umeed Foundation",
    client: "Khondha · AUF-K",
    status: "Client project",
    category: "Community · Non-profit",
    image: "/projects/al-umeed-foundation.svg",
    alt: "Al-Umeed Foundation website concept shown on desktop and mobile screens",
    description: "A community-focused digital platform supporting village welfare, youth initiatives, community participation and transparent contributions.",
    features: ["Community platform", "Donor engagement", "Financial transparency", "Responsive web"],
  },
  {
    name: "IEA Workforce",
    client: "Iqbal Electrical Automation",
    status: "Ongoing",
    category: "Industrial · HRMS",
    image: "/projects/iea-workforce.svg",
    alt: "IEA Workforce HRMS dashboard and employee portal concept on desktop and mobile",
    description: "A workforce management platform for industrial and electrical project operations, bringing employee administration and field workflows into one system.",
    features: ["Employee management", "Attendance & geofencing", "Site management", "Payroll", "Reports"],
  },
];

export default function Home() {
  return <main>
    <header className="site-header"><nav className="container nav-row">
      <a href="#" aria-label="Qodeflow Technologies home" className="brand"><img src="/qodeflow-logo.svg" alt="Qodeflow Technologies" /></a>
      <div className="nav-links"><a href="#work">Work</a><a href="#services">Services</a><a href="#approach">Approach</a><a href="#contact">Contact</a></div>
      <a className="button button-ghost" href="#contact">Start a project <span aria-hidden>↗</span></a>
    </nav></header>
    <section className="container hero">
      <HeroMesh />
      <div className="hero-content">
      <div className="hero-badge"><span className="hero-badge-dot" /> DIGITAL PRODUCTS · BUILT WITH INTELLIGENCE</div>
      <div className="eyebrow">Software development · Digital solutions</div>
      <h1>Engineering<br/><span>what’s next.</span></h1>
      <div className="hero-bottom"><p className="muted">We turn ambitious ideas into reliable digital products. From custom web platforms to intelligent software, we build technology that moves businesses forward.</p><a className="button" href="#work">Explore our work <span aria-hidden>↓</span></a></div>
      <div className="hero-foot"><span>STRATEGY · DESIGN · ENGINEERING</span><span>BUILT FOR WHAT’S NEXT</span></div>
      </div>
    </section>
    <section id="work" className="work-section"><div className="container">
      <div className="section-heading"><div><div className="eyebrow">Selected work</div><h2>Built with purpose.</h2></div><p className="muted">A selection of client work and an active product engagement. More case studies will be added as projects are approved for publication.</p></div>
      <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.name}>
        <div className="project-image"><img src={project.image} alt={project.alt} loading="lazy"/></div>
        <div className="project-content"><div className="project-meta"><span className={project.status === "Ongoing" ? "status status-ongoing" : "status"}>{project.status}</span><span className="eyebrow">{project.category}</span></div>
          <h3>{project.name}</h3><div className="project-client">{project.client}</div><p className="muted project-description">{project.description}</p>
          <div className="project-tags">{project.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
        </div>
      </article>)}</div>
    </div></section>
    <section id="services" className="services-section"><div className="container"><div className="eyebrow">What we do</div><h2 className="large-heading">Technology shaped around real business needs.</h2>
      <div className="service-grid">{services.map(s=><article className="service-item" key={s.number}><div className="service-image"><img src={s.image} alt={s.alt} loading="lazy" /></div><div className="service-number eyebrow">{s.number} / 06</div><h3>{s.title}</h3><p className="muted">{s.text}</p><div className="service-detail">{s.detail}</div></article>)}</div>
    </div></section>
    <section id="approach" className="container approach-section"><div className="eyebrow">A thoughtful process</div><div className="approach-grid"><h2>Clear thinking.<br/>Careful building.</h2><p className="muted">Good software starts with understanding the problem. We work in focused stages: discover what matters, define the right solution, build with care, and keep improving after launch.</p></div></section>
    <section id="contact" className="contact-section"><div className="container"><div className="eyebrow">Have a challenge in mind?</div><h2>Let’s make your next move count.</h2><a className="button contact-button" href="mailto:hello@qodeflow.com">Start a conversation ↗</a></div></section>
    <footer className="container footer"><span>© {new Date().getFullYear()} Qodeflow Technologies</span><span className="muted">Engineering What’s Next.</span></footer>
  </main>;
}
