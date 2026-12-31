import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Server,
  Sparkles,
  Workflow,
  X
} from "lucide-react";

import { motion } from "framer-motion";
import { useState } from "react";

const skills = [
  { title: "Frontend", icon: Code2, items: ["React.js", "TypeScript", "JavaScript (ES6+)", "Redux", "Angular", "HTML5", "CSS3 / SCSS", "Material UI"] },
  { title: "Backend", icon: Server, items: ["Java 17", "Spring Boot", "REST APIs", "Spring Data JPA", "Microservices", "Validation", "Exception Handling"] },
  { title: "Database & Tools", icon: Database, items: ["MySQL", "Git", "GitHub", "Bitbucket", "Gradle", "Maven", "Postman", "Eclipse", "VS Code"] },
  { title: "Quality & AI", icon: BrainCircuit, items: ["Cypress", "Jest", "SonarQube", "ESLint", "Generative AI", "AI-assisted development", "Prompt Engineering (learning)"] }
];

const projects = [
  {
    number: "01", name: "Global Onboarding", type: "Enterprise HR platform",
    description: "A role-based candidate onboarding experience supporting candidate creation, approval workflows and lifecycle progression from initiation through final approval.",
    points: ["Built responsive, reusable React interfaces and validated forms", "Integrated REST endpoints using Axios and Redux-based state management", "Supported role-based workflows for Hiring Managers, HR Managers and Approvers", "Added Cypress component automation and internationalization support"],
    stack: ["React.js", "Redux", "Axios", "Cypress", "i18next"],
    note: "Professional project · MOURITech"
  },
  {
    number: "02", name: "Support Tracker", type: "Full-stack learning project",
    description: "A support incident management application developed to strengthen end-to-end engineering skills across API design, persistence, validation and observability.",
    points: ["Designed REST APIs using Spring Boot and Java 17", "Implemented CRUD operations with Spring Data JPA and MySQL", "Added request validation and centralized exception handling", "Configured application logging and Actuator metrics"],
    stack: ["Java 17", "Spring Boot", "Gradle", "MySQL", "Actuator"],
    note: "Personal project · In progress"
  },
  {
    number: "03", name: "AI Full Stack Lab", type: "Current learning focus",
    description: "A growing collection of practical experiments exploring how AI capabilities can be integrated into reliable full-stack applications.",
    points: ["Building a foundation in LLM and Generative AI concepts", "Exploring AI-powered application workflows and API integration", "Applying existing React and Java experience to AI product development"],
    stack: ["React", "TypeScript", "Java", "Spring Boot", "GenAI"],
    note: "Learning track · In progress"
  }
];

const experience = [
  { role: "Senior Software Engineer · Full Stack (React + Java)", company: "MOURITech", period: "Sep 2022 – Present", location: "Hyderabad, India", details: ["Developing enterprise web application features with a frontend focus using React.js and modern JavaScript.", "Building reusable UI components, responsive forms and role-based user experiences.", "Collaborating with backend teams on Java / Spring Boot REST API integration.", "Contributing to quality, performance, debugging and automated UI testing."] }
];

const fade = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = "vvgyadav16@gmail.com";
  const nav = ["About", "Skills", "Experience", "Projects", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">VG</span><span>Portfolio<span className="brand-dot">.</span></span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="show" variants={fade}>
            <div className="eyebrow"><span className="status-dot" /> OPEN TO THE RIGHT OPPORTUNITY</div>
            <p className="hero-kicker">Hello, I&apos;m a</p>
            <h1>AI Full Stack<br /><span className="gradient-text">Engineer.</span></h1>
            <p className="hero-summary">I build thoughtful digital experiences with <strong>React, Java and Spring Boot</strong> — and I&apos;m expanding that foundation into AI-powered applications.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <Mail size={16} /></a>
            </div>
            <div className="hero-meta"><span><BriefcaseBusiness size={15} /> 4+ years experience</span><span><MapPin size={15} /> India · Remote opportunities</span></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .15 }}>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="profile-card">
              <div className="profile-card-top"><span className="mini-dot" /><span className="mini-dot" /><span className="mini-dot" /><span className="card-label">ENGINEER_PROFILE.ts</span></div>
              <div className="code-lines"><p><span className="syntax-purple">const</span> engineer = {"{"}</p><p className="indent"><span className="syntax-blue">name</span>: <span className="syntax-green">&quot;VenuGopal Yadav Vajjala&quot;</span>,</p><p className="indent"><span className="syntax-blue">focus</span>: <span className="syntax-green">&quot;AI + Full Stack&quot;</span>,</p><p className="indent"><span className="syntax-blue">frontend</span>: [<span className="syntax-green">&quot;React&quot;</span>, <span className="syntax-green">&quot;TS&quot;</span>],</p><p className="indent"><span className="syntax-blue">backend</span>: [<span className="syntax-green">&quot;Java&quot;</span>, <span className="syntax-green">&quot;Spring&quot;</span>],</p><p className="indent"><span className="syntax-blue">mindset</span>: <span className="syntax-green">&quot;Always learning&quot;</span></p><p>{"}"};</p></div>
              <div className="profile-card-bottom"><span className="pulse" /> Building what&apos;s next</div>
            </div>
            <div className="float-chip chip-react"><Code2 size={17} /> React + TypeScript</div>
            <div className="float-chip chip-ai"><Sparkles size={17} /> AI Engineering</div>
            <div className="hero-orb"><BrainCircuit size={46} strokeWidth={1.2} /></div>
          </motion.div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>Engineering with <span className="gradient-text">purpose.</span></h2></div>
          <div className="about-grid">
            <div className="about-intro"><p className="large-copy">I&apos;m a software engineer with a strong foundation in frontend-focused full-stack development.</p><p>Over 4+ years, I&apos;ve worked with React.js, JavaScript and Java Spring Boot to deliver enterprise application features. I enjoy turning complex workflows into clear, maintainable user experiences and collaborating across the stack to get things shipped.</p><p>Now I&apos;m building on that experience to grow into AI engineering — combining full-stack fundamentals with practical Generative AI skills.</p></div>
            <div className="about-stats"><div className="stat-card"><strong>4<span>+</span></strong><small>Years of experience</small></div><div className="stat-card"><strong>3</strong><small>Core project tracks</small></div><div className="stat-card"><strong>2</strong><small>Core engineering layers</small></div><div className="stat-card stat-highlight"><Sparkles size={21} /><strong>AI</strong><small>Next chapter</small></div></div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>My technical <span className="gradient-text">stack.</span></h2><p>Tools and technologies I use, have worked with, or am actively developing.</p></div>
          <div className="skills-grid">{skills.map((group, i) => { const Icon = group.icon; return <motion.article className="skill-card" key={group.title} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} transition={{ delay: i * .08 }}><div className="skill-icon"><Icon size={21} /></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.article>; })}</div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading"><span className="section-index">03 / EXPERIENCE</span><h2>Where I&apos;ve <span className="gradient-text">grown.</span></h2></div>
          <div className="timeline">{experience.map(job => <article className="timeline-item" key={job.company}><div className="timeline-marker" /><div className="experience-card"><div className="experience-top"><div><span className="company-label">{job.company}</span><h3>{job.role}</h3></div><span className="period">{job.period}</span></div><p className="location"><MapPin size={14} /> {job.location}</p><ul>{job.details.map(d => <li key={d}><CheckCircle2 size={16} />{d}</li>)}</ul></div></article>)}</div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading"><span className="section-index">04 / SELECTED WORK</span><h2>Projects in <span className="gradient-text">practice.</span></h2><p>A mix of enterprise delivery and hands-on engineering growth.</p></div>
          <div className="projects-list">{projects.map((project, i) => <motion.article className="project-card" key={project.number} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} transition={{ delay: i * .08 }}><div className="project-number">{project.number}</div><div className="project-content"><div className="project-topline"><span>{project.type}</span><span className="project-note">{project.note}</span></div><h3>{project.name}</h3><p className="project-description">{project.description}</p><ul className="project-points">{project.points.map(p => <li key={p}>{p}</li>)}</ul><div className="project-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div><div className="project-arrow"><ArrowUpRight size={21} /></div></motion.article>)}</div>
        </section>

        <section className="section approach-section">
          <div className="section-heading"><span className="section-index">05 / HOW I WORK</span><h2>Curious by nature.<br /><span className="gradient-text">Reliable by design.</span></h2></div>
          <div className="approach-grid"><div><Layers3 /><h3>Build with clarity</h3><p>Reusable components, understandable code and maintainable architecture.</p></div><div><Workflow /><h3>Think end to end</h3><p>Connect user experience, APIs, data and delivery into one complete solution.</p></div><div><BrainCircuit /><h3>Keep evolving</h3><p>Learn continuously and apply emerging AI capabilities to real engineering problems.</p></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <div className="section-index">06 / CONTACT</div>
          <h2>Have a good problem<br />to <span className="gradient-text">solve?</span></h2>
          <p>I&apos;m interested in meaningful engineering opportunities, collaborative teams and AI-powered product development.</p>
          <div className="contact-actions"><a className="button button-primary" href={`mailto:${email}`}>Start a conversation <Mail size={17} /></a><button className="button button-quiet" onClick={() => { navigator.clipboard?.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }}><span>{copied ? "Email copied" : "Copy email"}</span> <Download size={16} /></button></div>
          <div className="social-links"><a href="https://linkedin.com/in/vajjala-venugopal-yadav" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ExternalLink size={13} /></a><a href="https://github.com/17691a03l9" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ExternalLink size={13} /></a></div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">VG</span><span>Portfolio<span className="brand-dot">.</span></span></a><span>Designed & built with care · © {new Date().getFullYear()}</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}
export default App;