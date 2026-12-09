const services = [
  { number: "01", title: "Web experiences", text: "High-performance websites and web applications built around your business goals." },
  { number: "02", title: "Custom software", text: "Purpose-built platforms that simplify operations and connect your workflows." },
  { number: "03", title: "SaaS products", text: "Scalable product foundations, from first MVP to a platform ready to grow." },
  { number: "04", title: "AI & automation", text: "Practical intelligence and thoughtful automation for everyday business problems." },
];

export default function Home() {
  return <main>
    <header style={{ borderBottom: "1px solid var(--border)" }}><nav className="container" style={{height:82,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
      <a href="#" aria-label="Qodeflow home" style={{fontSize:22,fontWeight:750,letterSpacing:"-.06em"}}>qodeflow<span style={{color:"var(--silver)"}}>.</span></a>
      <div className="muted" style={{display:"flex",gap:28,fontSize:13}}><a href="#services">Services</a><a href="#approach">Approach</a><a href="#contact">Contact</a></div>
      <a className="button button-ghost" href="#contact">Start a project <span aria-hidden>↗</span></a>
    </nav></header>

    <section className="container" style={{paddingTop:"clamp(100px,16vw,190px)",paddingBottom:130}}>
      <div className="eyebrow">Independent software development company</div>
      <h1 style={{fontSize:"clamp(54px,9vw,112px)",lineHeight:.98,letterSpacing:"-.075em",fontWeight:600,maxWidth:950,margin:"28px 0"}}>Engineering<br/><span style={{color:"var(--silver)"}}>what’s next.</span></h1>
      <div style={{display:"flex",flexWrap:"wrap",alignItems:"end",justifyContent:"space-between",gap:32,marginTop:42}}>
        <p className="muted" style={{fontSize:17,lineHeight:1.8,maxWidth:490,margin:0}}>We turn ambitious ideas into reliable digital products. From custom web platforms to intelligent software, we build technology that moves businesses forward.</p>
        <a className="button" href="#contact">Let’s build something <span aria-hidden>↗</span></a>
      </div>
      <div style={{marginTop:100,borderTop:"1px solid var(--border)",paddingTop:22,display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap"}} className="muted"><span>STRATEGY · DESIGN · ENGINEERING</span><span>BUILT FOR WHAT’S NEXT — 01 / 04</span></div>
    </section>

    <section id="services" style={{background:"var(--background-secondary)",padding:"100px 0"}}><div className="container">
      <div className="eyebrow">What we do</div><h2 style={{fontSize:"clamp(36px,5vw,62px)",letterSpacing:"-.055em",fontWeight:550,maxWidth:650,margin:"22px 0 55px"}}>Technology shaped around real business needs.</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",borderTop:"1px solid var(--border)"}}>{services.map(s=><article key={s.number} style={{padding:"28px 24px 30px 0",borderBottom:"1px solid var(--border)"}}><div className="eyebrow">{s.number}</div><h3 style={{fontSize:21,fontWeight:550,margin:"32px 0 12px"}}>{s.title}</h3><p className="muted" style={{lineHeight:1.75,fontSize:14,maxWidth:270}}>{s.text}</p></article>)}</div>
    </div></section>

    <section id="approach" className="container" style={{padding:"110px 0"}}><div className="eyebrow">A thoughtful process</div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:40,marginTop:38}}><h2 style={{fontSize:"clamp(34px,5vw,58px)",letterSpacing:"-.06em",fontWeight:550,margin:0}}>Clear thinking.<br/>Careful building.</h2><p className="muted" style={{lineHeight:1.9,maxWidth:440,margin:0}}>Good software starts with understanding the problem. We work in focused stages: discover what matters, define the right solution, build with care, and keep improving after launch.</p></div></section>

    <section id="contact" style={{background:"var(--silver)",color:"#101010",padding:"90px 0"}}><div className="container"><div style={{fontSize:11,letterSpacing:".2em"}}>HAVE A CHALLENGE IN MIND?</div><h2 style={{fontSize:"clamp(42px,7vw,82px)",letterSpacing:"-.07em",fontWeight:600,maxWidth:800,margin:"25px 0 35px"}}>Let’s make your next move count.</h2><a className="button" style={{background:"#101010",color:"#f5f5f5",borderColor:"#101010"}} href="mailto:hello@qodeflow.com">Start a conversation ↗</a></div></section>
    <footer className="container" style={{padding:"28px 0",display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap",fontSize:12}}><span>© {new Date().getFullYear()} Qodeflow Technologies</span><span className="muted">Engineering What’s Next.</span></footer>
  </main>;
}
