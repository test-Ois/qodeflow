const services = [
  { number: "01", title: "Website development", text: "Fast, accessible websites and web applications built around your business goals." },
  { number: "02", title: "Custom software", text: "Purpose-built platforms that simplify operations and connect your workflows." },
  { number: "03", title: "SaaS development", text: "Scalable product foundations, from first MVP to a platform ready to grow." },
  { number: "04", title: "AI & automation", text: "Practical intelligence and thoughtful automation for everyday business problems." },
  { number: "05", title: "UI/UX design", text: "Clear, considered interfaces that make complex products feel simple." },
  { number: "06", title: "Maintenance & support", text: "Reliable improvements, monitoring and technical care after launch." },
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
      <div className="eyebrow">Software development · Digital solutions</div>
      <h1>Engineering<br/><span>what’s next.</span></h1>
      <div className="hero-bottom"><p className="muted">We turn ambitious ideas into reliable digital products. From custom web platforms to intelligent software, we build technology that moves businesses forward.</p><a className="button" href="#work">Explore our work <span aria-hidden>↓</span></a></div>
      <div className="hero-foot"><span>STRATEGY · DESIGN · ENGINEERING</span><span>BUILT FOR WHAT’S NEXT</span></div>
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
      <div className="service-grid">{services.map(s=><article className="service-item" key={s.number}><div className="eyebrow">{s.number}</div><h3>{s.title}</h3><p className="muted">{s.text}</p></article>)}</div>
    </div></section>
    <section id="approach" className="container approach-section"><div className="eyebrow">A thoughtful process</div><div className="approach-grid"><h2>Clear thinking.<br/>Careful building.</h2><p className="muted">Good software starts with understanding the problem. We work in focused stages: discover what matters, define the right solution, build with care, and keep improving after launch.</p></div></section>
    <section id="contact" className="contact-section"><div className="container"><div className="eyebrow">Have a challenge in mind?</div><h2>Let’s make your next move count.</h2><a className="button contact-button" href="mailto:hello@qodeflow.com">Start a conversation ↗</a></div></section>
    <footer className="container footer"><span>© {new Date().getFullYear()} Qodeflow Technologies</span><span className="muted">Engineering What’s Next.</span></footer>
  </main>;
}
