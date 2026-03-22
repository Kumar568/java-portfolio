import { useState } from "react";

const skills = {
  backend: ["Java", "Spring Boot", "Spring MVC", "Microservices", "REST APIs", "Hibernate", "JPA", "Maven"],
  frontend: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Redux", "Bootstrap"],
  cloud: ["AWS (EC2, S3, RDS)", "Docker", "Kubernetes", "CI/CD", "Git", "Jenkins"],
  databases: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
};

const projects = [
  {
    name: "TCRA — Certificate Management System",
    stack: "Spring Boot · Microservices · React · AWS",
    desc: "Built a distributed certificate lifecycle management platform using microservices architecture. Implemented service discovery, API gateway, and inter-service communication with REST.",
    tags: ["Microservices", "Java", "React", "AWS"],
    color: "#1a1a2e",
    accent: "#4f8ef7",
  },
  {
    name: "RHIS — Healthcare Information System",
    stack: "Spring Boot · Hibernate · React · MySQL",
    desc: "Developed a full-featured healthcare information system managing patient records, appointments, and billing. Designed RESTful APIs consumed by React frontend.",
    tags: ["Healthcare", "Spring Boot", "React", "MySQL"],
    color: "#0d1b2a",
    accent: "#38c9a4",
  },
  {
    name: "AAIIS & MMS — Admin Software Suite",
    stack: "Java · Spring MVC · Oracle · Bootstrap",
    desc: "Delivered dual administrative applications for BARC — an inventory & inspection system and a material management system. Focused on high availability and data integrity.",
    tags: ["Enterprise", "Java", "Oracle", "BARC"],
    color: "#1b1a0d",
    accent: "#f5a623",
  },
  {
    name: "Hospital Management System",
    stack: "JavaScript · HTML5 · CSS3",
    desc: "Open-source hospital management portal built with vanilla JS. Features patient registration, department routing, and staff scheduling dashboards.",
    tags: ["Open Source", "JavaScript", "Frontend"],
    color: "#1a0d1b",
    accent: "#c46ef5",
    github: "https://github.com/Kumar568/Hospital-Management",
  },
  {
    name: "Subscriber Portal",
    stack: "HTML · CSS · JavaScript",
    desc: "A clean subscriber management portal handling user registration, plan selection, and account lifecycle flows.",
    tags: ["Portal", "HTML", "CSS"],
    color: "#0d1a15",
    accent: "#4fcf8a",
    github: "https://github.com/Kumar568/Subscriber-portal",
  },
  {
    name: "E-commerce Platform",
    stack: "JavaScript · HTML · CSS",
    desc: "Full frontend e-commerce website with product catalog, cart management, and checkout flow.",
    tags: ["E-commerce", "JavaScript", "Frontend"],
    color: "#1a100d",
    accent: "#f76b4f",
    github: "https://github.com/Kumar568/Ecommerce",
  },
];

const experience = [
  {
    role: "Java Full Stack Developer",
    company: "TCRA (Tanzania Communications Regulatory Authority)",
    period: "2022 – Present",
    points: [
      "Architected certificate management microservices handling 50K+ monthly transactions",
      "Reduced system latency by 35% via Redis caching and DB query optimization",
      "Led a 4-member team in Agile sprints with bi-weekly deployments to AWS",
    ],
  },
  {
    role: "Full Stack Java Developer",
    company: "BARC (Bhabha Atomic Research Centre)",
    period: "2020 – 2022",
    points: [
      "Developed AAIIS and MMS admin software suites serving 200+ internal users",
      "Integrated Oracle DB procedures into Spring MVC backend with zero downtime",
      "Introduced unit test coverage from 0% to 78% using JUnit and Mockito",
    ],
  },
  {
    role: "Junior Java Developer",
    company: "Healthcare IT Firm",
    period: "2019 – 2020",
    points: [
      "Built core modules of RHIS including patient records and billing APIs",
      "Migrated legacy JSP views to React SPA improving load time by 60%",
    ],
  },
];

const NavDot = ({ active, onClick, label }) => (
  <button
    onClick={onClick}
    title={label}
    style={{
      width: active ? 28 : 8,
      height: 8,
      borderRadius: 4,
      background: active ? "#4f8ef7" : "rgba(255,255,255,0.25)",
      border: "none",
      cursor: "pointer",
      transition: "all 0.3s ease",
      padding: 0,
    }}
  />
);

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");
  const [activeSkillGroup, setActiveSkillGroup] = useState("backend");

  const sections = ["about", "skills", "projects", "experience", "contact"];

  const scrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#0a0a0f", color: "#e8e8f0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #2a2a3e; border-radius: 2px; }
        .tag { display: inline-block; font-size: 11px; font-weight: 500; padding: 3px 10px; border-radius: 20px; letter-spacing: 0.04em; }
        .chip { display: inline-block; font-size: 12px; padding: 5px 12px; border-radius: 6px; background: rgba(79,142,247,0.1); color: #4f8ef7; border: 1px solid rgba(79,142,247,0.2); margin: 3px; font-family: 'Space Mono', monospace; }
        .proj-card { background: #111118; border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; padding: 24px; transition: transform 0.2s, border-color 0.2s; }
        .proj-card:hover { transform: translateY(-3px); border-color: rgba(255,255,255,0.15); }
        .exp-item { border-left: 2px solid #2a2a3e; padding-left: 20px; margin-bottom: 32px; position: relative; }
        .exp-item::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: #4f8ef7; position: absolute; left: -5px; top: 4px; }
        .nav-link { background: none; border: none; color: rgba(255,255,255,0.45); font-size: 13px; cursor: pointer; padding: 6px 0; letter-spacing: 0.08em; text-transform: uppercase; transition: color 0.2s; font-family: 'Space Mono', monospace; }
        .nav-link:hover { color: #e8e8f0; }
        .nav-link.active { color: #4f8ef7; }
        .section { padding: 80px 0; }
        .section-label { font-family: 'Space Mono', monospace; font-size: 11px; color: #4f8ef7; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 8px; }
        .section-title { font-size: 32px; font-weight: 600; color: #ffffff; margin-bottom: 48px; }
        .skill-btn { background: none; border: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); padding: 7px 16px; border-radius: 6px; cursor: pointer; font-size: 13px; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
        .skill-btn.active { background: #4f8ef7; border-color: #4f8ef7; color: #fff; }
        a { color: #4f8ef7; text-decoration: none; }
        a:hover { text-decoration: underline; }
      `}</style>

      {/* Fixed sidebar nav */}
      <nav style={{ position: "fixed", left: 40, top: "50%", transform: "translateY(-50%)", zIndex: 100, display: "flex", flexDirection: "column", gap: 8 }}>
        {sections.map(s => (
          <button key={s} className={`nav-link${activeSection === s ? " active" : ""}`} onClick={() => scrollTo(s)}>
            {s}
          </button>
        ))}
      </nav>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 24px 0 140px" }}>

        {/* HERO */}
        <section id="about" className="section" style={{ paddingTop: 120, minHeight: "85vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p className="section-label">Java Full Stack Developer</p>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 600, lineHeight: 1.1, color: "#fff", marginBottom: 20, letterSpacing: "-0.02em" }}>
            Keerthan Kumar HN<br />
            <span style={{ color: "#4f8ef7" }}></span>
          </h1>
          <p style={{ fontSize: 18, color: "rgba(232,232,240,0.65)", maxWidth: 520, lineHeight: 1.7, marginBottom: 32 }}>
            5+ years building scalable Java backends and React frontends — from microservices at TCRA to enterprise admin suites at BARC. Based in Bangalore.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["Java · Spring Boot", "Microservices", "React.js", "AWS", "5 YOE"].map(tag => (
              <span key={tag} className="tag" style={{ background: "rgba(79,142,247,0.12)", color: "#7aabff", border: "1px solid rgba(79,142,247,0.25)" }}>{tag}</span>
            ))}
          </div>
          <div style={{ marginTop: 48, display: "flex", gap: 16 }}>
            <a href="https://github.com/Kumar568" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", padding: "10px 20px", borderRadius: 8, color: "#e8e8f0", fontSize: 14, textDecoration: "none" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              Kumar568
            </a>
            <button onClick={() => scrollTo("contact")} style={{ background: "#4f8ef7", border: "none", padding: "10px 24px", borderRadius: 8, color: "#fff", fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
              Get in touch →
            </button>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <p className="section-label">Technical expertise</p>
          <h2 className="section-title">Skills</h2>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
            {Object.keys(skills).map(g => (
              <button key={g} className={`skill-btn${activeSkillGroup === g ? " active" : ""}`} onClick={() => setActiveSkillGroup(g)}>
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: 24, minHeight: 80 }}>
            {skills[activeSkillGroup].map(s => <span key={s} className="chip">{s}</span>)}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <p className="section-label">Work & open source</p>
          <h2 className="section-title">Projects</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {projects.map(p => (
              <div key={p.name} className="proj-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: p.color, border: `1px solid ${p.accent}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 14, height: 14, borderRadius: 3, background: p.accent, opacity: 0.9 }} />
                  </div>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                      view
                    </a>
                  )}
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 6, lineHeight: 1.4 }}>{p.name}</h3>
                <p style={{ fontSize: 11, color: p.accent, fontFamily: "Space Mono, monospace", marginBottom: 10, letterSpacing: "0.02em" }}>{p.stack}</p>
                <p style={{ fontSize: 13, color: "rgba(232,232,240,0.55)", lineHeight: 1.6, marginBottom: 14 }}>{p.desc}</p>
                <div>{p.tags.map(t => <span key={t} className="tag" style={{ background: `${p.accent}18`, color: p.accent, marginRight: 4, fontSize: 10 }}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <p className="section-label">Career timeline</p>
          <h2 className="section-title">Experience</h2>
          {experience.map(e => (
            <div key={e.role} className="exp-item">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4, flexWrap: "wrap", gap: 8 }}>
                <h3 style={{ fontSize: 17, fontWeight: 600, color: "#fff" }}>{e.role}</h3>
                <span style={{ fontSize: 12, color: "#4f8ef7", fontFamily: "Space Mono, monospace" }}>{e.period}</span>
              </div>
              <p style={{ fontSize: 13, color: "rgba(232,232,240,0.45)", marginBottom: 14 }}>{e.company}</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                {e.points.map(pt => (
                  <li key={pt} style={{ fontSize: 14, color: "rgba(232,232,240,0.7)", paddingLeft: 16, position: "relative", lineHeight: 1.6 }}>
                    <span style={{ position: "absolute", left: 0, color: "#4f8ef7" }}>›</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* CONTACT */}
        <section id="contact" className="section" style={{ paddingBottom: 120 }}>
          <p className="section-label">Let's connect</p>
          <h2 className="section-title">Contact</h2>
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 40, maxWidth: 480 }}>
            <p style={{ fontSize: 16, color: "rgba(232,232,240,0.6)", lineHeight: 1.7, marginBottom: 32 }}>
              Open to senior Java Full Stack and backend architect roles. Based in Bangalore — available for hybrid or remote opportunities.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <a href="mailto:keerthankumarh01@gmail.com" style={{ display: "flex", alignItems: "center", gap: 12, color: "#e8e8f0", textDecoration: "none", fontSize: 15 }}>
                <span style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>✉</span>
                keerthankumarh01@gmail.com
              </a>
              <a href="https://github.com/Kumar568?tab=repositories" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 12, color: "#e8e8f0", textDecoration: "none", fontSize: 15 }}>
                <span style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#4f8ef7"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                </span>
                github.com/Kumar568
              </a>
              <a href="https://www.linkedin.com/in/keerthan-kumar-03787a367/" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 12, color: "#e8e8f0", textDecoration: "none", fontSize: 15 }}>
                <span style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#4f8ef7", fontSize: 13, fontWeight: 700, fontFamily: "monospace" }}>in</span>
                LinkedIn profile
              </a>
            </div>
            <div style={{ marginTop: 32, padding: "16px 20px", background: "rgba(79,142,247,0.06)", borderRadius: 8, border: "1px solid rgba(79,142,247,0.15)" }}>
              <p style={{ fontSize: 12, color: "#4f8ef7", fontFamily: "Space Mono, monospace", letterSpacing: "0.05em" }}>OPEN TO WORK</p>
              <p style={{ fontSize: 13, color: "rgba(232,232,240,0.5)", marginTop: 4 }}>Senior Java Dev · Full Stack Architect · Tech Lead roles</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
