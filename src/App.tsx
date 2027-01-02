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
  Languages,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Server,
  Sparkles,
  X
} from "lucide-react";

import { motion } from "framer-motion";
import { useState } from "react";

const skills = [
  { title: "Frontend", icon: Code2, items: ["React.js", "Angular", "JavaScript (ES6+)", "TypeScript", "Redux", "HTML5", "CSS3 / SCSS", "Bootstrap", "Material UI"] },
  { title: "Backend & APIs", icon: Server, items: ["Java", "Spring Boot", "REST APIs", "Axios", "JSON", "Backend service collaboration"] },
  { title: "Database & Delivery", icon: Database, items: ["MySQL", "MongoDB", "Git", "GitHub", "Bitbucket", "Docker", "CI/CD basics", "Postman"] },
  { title: "Quality & AI Tools", icon: BrainCircuit, items: ["Cypress", "Karma", "Jasmine", "SonarQube", "ESLint", "GitHub Copilot", "Cursor AI", "ChatGPT", "Claude AI"] }
];

const projects = [
  {
    number: "01", name: "Enterprise Onboarding Platform", type: "Enterprise HR platform", period: "May 2025 – Present",
    description: "An enterprise onboarding application supporting candidate creation, role-based approvals and candidate lifecycle progression from initiation through final approval.",
    points: ["Developed candidate creation and approval modules for Hiring, HR and Approver teams", "Implemented candidate lifecycle workflows from initiation to final approval", "Integrated REST APIs using Axios and collaborated with Java / Spring Boot backend teams", "Implemented role-based access workflows and i18next internationalization", "Built responsive, validated forms and automated UI flows using Cypress", "Used AI-assisted development tools for UI implementation and debugging"],
    stack: ["React.js", "Redux", "Cypress", "Axios", "i18next", "Java", "Spring Boot"],
    note: "Professional experience · details generalized"
  },
  {
    number: "02", name: "Patient Portal", type: "Healthcare application", period: "Nov 2024 – Mar 2025",
    description: "Frontend development for a patient portal, building maintainable Angular and TypeScript modules with a focus on code quality and testing.",
    points: ["Developed patient portal modules using Angular and Material UI", "Built scalable frontend modules with TypeScript", "Wrote unit tests using Karma and Jasmine", "Maintained code quality using ESLint and SonarQube", "Managed issues and source control with Jira and Bitbucket"],
    stack: ["Angular", "TypeScript", "Material UI", "Bootstrap", "Karma", "Jasmine"],
    note: "Professional experience · client identity omitted"
  },
  {
    number: "03", name: "HR Management Platform", type: "Human resources management system", period: "Feb 2024 – Sep 2024",
    description: "HR modules built with React.js and Redux, including reusable components, API integration and automated testing.",
    points: ["Built core HR modules using React.js and Redux", "Created reusable components and integrated APIs for dynamic data handling", "Automated tests using Cypress; resume records a 60% reduction in bugs", "Used Jira for sprint planning and issue tracking"],
    stack: ["React.js", "Redux", "Bootstrap", "Cypress", "Jira"],
    note: "Professional experience · details generalized"
  },
  {
    number: "04", name: "Healthcare Dashboards", type: "Responsive dashboards", period: "Jan 2023 – Dec 2023",
    description: "Responsive user interfaces and dashboards developed with React.js, Material UI and Redux.",
    points: ["Developed responsive UI components and dashboards", "Integrated Redux for application state and asynchronous data handling", "Applied ESLint, Prettier and modular reusable component practices", "Collaborated with the team to deliver features in Agile sprints"],
    stack: ["React.js", "Material UI", "Redux", "ESLint", "Prettier"],
    note: "Professional experience · details generalized"
  },
  {
    number: "05", name: "Support Tracker", type: "Full-stack personal project", period: "Personal learning project · In progress",
    description: "A support incident management application built to practise end-to-end development with Java, Spring Boot and MySQL.",
    points: ["Designed REST APIs using Java 17 and Spring Boot", "Implemented CRUD operations with Spring Data JPA and MySQL", "Added request validation and centralized exception handling", "Configured application logging and Actuator metrics"],
    stack: ["Java 17", "Spring Boot", "Gradle", "MySQL", "Actuator"],
    note: "Personal project · In progress"
  }
];

const experience = [
  { role: "Software Engineer | Frontend Developer", company: "MOURI Tech", period: "Sep 2022 – Present", location: "Hyderabad, Telangana, India", details: ["Developing enterprise frontend applications using React.js, Angular, JavaScript and TypeScript.", "Building reusable UI components and responsive experiences with Redux, Material UI, Bootstrap, HTML and CSS.", "Collaborating with backend teams on Java and Spring Boot services and REST API integration.", "Using Git and Bitbucket for version control and working in Agile / Scrum delivery teams.", "Contributing to automated testing, code quality, debugging and performance improvements."] }
];

const fade = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = "vvgyadav16@gmail.com";
  const nav = ["About", "Skills", "Experience", "Projects", "Services", "Education", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">VG</span><span>VenuGopal<span className="brand-dot">.</span></span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="show" variants={fade}>
            <div className="eyebrow"><span className="status-dot" /> FRONTEND-FOCUSED FULL STACK DEVELOPER</div>
            <p className="hero-kicker">Hello, I&apos;m</p>
            <h1>VenuGopal<br /><span className="gradient-text">Yadav.</span></h1>
            <p className="hero-summary">A software engineer with <strong>4.5 years of experience</strong> building responsive enterprise applications using React.js, Angular and JavaScript, with backend collaboration using Java and Spring Boot. Currently growing into AI-powered full-stack engineering.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <Mail size={16} /></a>
            </div>
            <div className="hero-meta"><span><BriefcaseBusiness size={15} /> 4.5 years experience</span><span><MapPin size={15} /> Hyderabad, India</span></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .15 }}>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="profile-card">
              <div className="profile-card-top"><span className="mini-dot" /><span className="mini-dot" /><span className="mini-dot" /><span className="card-label">ENGINEER_PROFILE.ts</span></div>
              <div className="code-lines"><p><span className="syntax-purple">const</span> engineer = {"{"}</p><p className="indent"><span className="syntax-blue">name</span>: <span className="syntax-green">&quot;Vajjala VenuGopal Yadav&quot;</span>,</p><p className="indent"><span className="syntax-blue">experience</span>: <span className="syntax-green">&quot;4.5 years&quot;</span>,</p><p className="indent"><span className="syntax-blue">frontend</span>: [<span className="syntax-green">&quot;React&quot;</span>, <span className="syntax-green">&quot;Angular&quot;</span>],</p><p className="indent"><span className="syntax-blue">backend</span>: [<span className="syntax-green">&quot;Java&quot;</span>, <span className="syntax-green">&quot;Spring Boot&quot;</span>],</p><p className="indent"><span className="syntax-blue">focus</span>: <span className="syntax-green">&quot;AI Engineering&quot;</span></p><p>{"}"};</p></div>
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
            <div className="about-intro"><p className="large-copy">I&apos;m a frontend-focused full-stack developer who enjoys building useful, maintainable web applications.</p><p>Across 4.5 years at MOURI Tech, I have worked on enterprise applications using React.js, Angular, JavaScript and TypeScript. My experience includes reusable UI components, Redux state management, REST API integration, automated testing and collaboration with Java / Spring Boot backend teams.</p><p>I&apos;m now extending these full-stack foundations into AI engineering through continuous learning and hands-on personal projects. My goal is to build reliable applications that combine strong user experiences with practical AI capabilities.</p></div>
            <div className="about-stats"><div className="stat-card"><strong>4.5</strong><small>Years of experience</small></div><div className="stat-card"><strong>4</strong><small>Enterprise projects</small></div><div className="stat-card"><strong>2</strong><small>Frontend + backend layers</small></div><div className="stat-card stat-highlight"><Sparkles size={21} /><strong>AI</strong><small>Developing specialization</small></div></div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>My technical <span className="gradient-text">stack.</span></h2><p>Technologies used across professional projects, personal development and ongoing learning.</p></div>
          <div className="skills-grid">{skills.map((group, i) => { const Icon = group.icon; return <motion.article className="skill-card" key={group.title} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} transition={{ delay: i * .08 }}><div className="skill-icon"><Icon size={21} /></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.article>; })}</div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading"><span className="section-index">03 / EXPERIENCE</span><h2>Where I&apos;ve <span className="gradient-text">grown.</span></h2></div>
          <div className="timeline">{experience.map(job => <article className="timeline-item" key={job.company}><div className="timeline-marker" /><div className="experience-card"><div className="experience-top"><div><span className="company-label">{job.company}</span><h3>{job.role}</h3></div><span className="period">{job.period}</span></div><p className="location"><MapPin size={14} /> {job.location}</p><ul>{job.details.map(d => <li key={d}><CheckCircle2 size={16} />{d}</li>)}</ul></div></article>)}</div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading"><span className="section-index">04 / SELECTED WORK</span><h2>Projects in <span className="gradient-text">practice.</span></h2><p>Enterprise applications delivered with project teams, alongside personal full-stack learning.</p></div>
          <div className="projects-list">{projects.map((project, i) => <motion.article className="project-card" key={project.number} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} transition={{ delay: i * .06 }}><div className="project-number">{project.number}</div><div className="project-content"><div className="project-topline"><span>{project.type}</span><span className="project-note">{project.period} · {project.note}</span></div><h3>{project.name}</h3><p className="project-description">{project.description}</p><ul className="project-points">{project.points.map(p => <li key={p}>{p}</li>)}</ul><div className="project-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div><div className="project-arrow"><ArrowUpRight size={21} /></div></motion.article>)}</div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading"><span className="section-index">05 / INDEPENDENT SERVICES</span><h2>What I can <span className="gradient-text">help build.</span></h2><p>For independent projects and permitted engagements, I can contribute across these areas.</p></div>
          <div className="approach-grid services-grid">
            <div><Code2 /><h3>Frontend development</h3><p>Responsive websites, React and Angular interfaces, reusable components, dashboards and UI integration.</p></div>
            <div><Server /><h3>Backend & API development</h3><p>Java and Spring Boot REST APIs, validation, persistence and integration with relational databases.</p></div>
            <div><BrainCircuit /><h3>Full-stack & AI-enabled prototypes</h3><p>End-to-end application prototypes and practical AI API integrations, scoped to demonstrated skills and project requirements.</p></div>
          </div>
          <p className="services-disclaimer">Independent work is considered subject to availability, employer policies and any applicable contractual obligations. No employer equipment, code, data or confidential materials are used.</p>
        </section>

        <section className="section approach-section" id="education">
          <div className="section-heading"><span className="section-index">06 / EDUCATION & LANGUAGES</span><h2>Grounded in learning.<br /><span className="gradient-text">Growing through practice.</span></h2></div>
          <div className="approach-grid credential-grid"><div><GraduationCap /><h3>Bachelor&apos;s Degree – Mechanical Engineering</h3><p>Madanapalle Institute of Technology and Science, Madanapalle</p><p>June 2017 – June 2021 · CGPA: 7.54 / 10</p></div><div><Languages /><h3>Languages</h3><p>Telugu – Native</p><p>English – Fluent (speaking, reading and writing)</p><p>Hindi – Reading and writing</p></div><div><Layers3 /><h3>Working approach</h3><p>Reusable components, maintainable code, collaborative delivery and continuous learning.</p></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <div className="section-index">07 / CONTACT</div>
          <h2>Have a good problem<br />to <span className="gradient-text">solve?</span></h2>
          <p>I&apos;m open to full-time software engineering opportunities and conversations about independent projects, subject to my current employment obligations and availability.</p>
          <div className="contact-actions"><a className="button button-primary" href={`mailto:${email}`}>Email me <Mail size={17} /></a><button className="button button-quiet" onClick={() => { navigator.clipboard?.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }}><span>{copied ? "Email copied" : "Copy email"}</span> <Download size={16} /></button></div>
           <div className="social-links"><a href="https://linkedin.com/in/vajjala-venugopal-yadav" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ExternalLink size={13} /></a><a href="https://github.com/17691a03l9" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ExternalLink size={13} /></a></div>
          <div className="social-links"><a href={`mailto:${email}`}><Mail size={17} /> {email}</a></div>
          <p className="contact-location"><MapPin size={14} /> Hyderabad, Telangana, India</p>
          <p className="contact-privacy">For professional inquiries, please use email. Public contact details are intentionally limited.</p>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">VG</span><span>VenuGopal<span className="brand-dot">.</span></span></a><span>Professional portfolio · © {new Date().getFullYear()} · Independent work subject to applicable policies</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}
export default App;
