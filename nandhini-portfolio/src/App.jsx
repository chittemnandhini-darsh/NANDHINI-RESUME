import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Phone, MapPin,
  Download, Code2, Layers3, Sparkles, Menu, X, ExternalLink,
  GraduationCap, BriefcaseBusiness, Award, ChevronDown
} from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'Her Support – Women Support Awareness Portal',
    type: 'FULL-STACK PROJECT',
    description: 'A web platform providing awareness and access to women-support resources covering safety, legal support, health and education. Includes a React frontend, Node.js/Express backend, MongoDB Atlas integration, admin authentication and resource management.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    github: 'https://github.com/chittemnandhini-darsh/5.-Women-Support-Awareness-Portal',
    demo: 'https://5-women-support-awareness-portal-server-m1t4qjdfa.vercel.app/',
    featured: true,
    visual: 'clean'
  },
  {
    number: '02',
    name: 'Task Management System',
    type: 'BACKEND PROJECT',
    description: 'A REST API project supporting task creation, retrieval, updates and deletion, using Express.js and MongoDB for backend and database integration, with Postman for API testing.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Postman'],
    github: 'https://github.com/chittemnandhini-darsh/Task-management-system',
    demo: null,
    visual: 'finance'
  },
  {
    number: '03',
    name: 'E-Commerce Storefront',
    type: 'FRONTEND PROJECT',
    description: 'A React-based shopping interface with product listings and reusable frontend components, styled with JavaScript, HTML and CSS.',
    stack: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/chittemnandhini-darsh/E-Commerce-Storefront-React',
    demo: 'https://e-commerce-storefront-react.vercel.app/#products',
    visual: 'store'
  },
  {
    number: '04',
    name: 'Income Expense Tracker',
    type: 'MILESTONE PROJECT',
    description: 'A project included in the supplied resume and project links. Further implementation details were not specified in the resume.',
    stack: ['Project details not specified'],
    github: 'https://github.com/chittemnandhini-darsh/Income-Expense-Tracker',
    demo: 'https://moonlit-pegasus-18c855.netlify.app/',
    visual: 'finance'
  }
];

const skills = [
  { group: 'Programming', items: ['Python', 'JavaScript'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'React.js'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { group: 'Database & libraries', items: ['MongoDB', 'MongoDB Atlas', 'SQL (Learning)', 'NumPy', 'Pandas', 'Matplotlib'] },
  { group: 'Tools', items: ['Visual Studio Code', 'Git', 'GitHub', 'Postman'] }
];

const certifications = [
  ['Full Stack Web Development', 'Future Interns', ''],
  ['Full Stack Development', 'Thiranex', '']
];

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading">
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
    {note && <p>{note}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navItems = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Journey'], ['contact', 'Contact']];

  return <>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">N.</span><span>CHITTEM NANDINI<span className="brand-dot">/</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {navItems.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-resume" href="/assets/Nandhini-Resume.pdf" download>Resume <Download size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Nandini<br/><span>Chittem.</span></h1>
          <div className="role-line"><span className="role-bar" /> Computer Science & Engineering Student</div>
          <p className="hero-description">Motivated CSE student with a growing full-stack toolkit, a problem-solving mindset, and an interest in building innovative web applications.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="/assets/Nandhini-Resume.pdf" download>Download CV <Download size={16}/></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/chittemnandhini-darsh" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href="https://www.linkedin.com/in/nandhini-chittem-21a871400/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href="mailto:chittemnandhini@gmail.com" aria-label="Email"><Mail size={18}/></a>
            <span className="social-caption">LET'S CONNECT</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="photo-frame"><img src="/assets/nandhini-profile.jpeg" alt="Professional portrait of Chittem Nandini" /></div>
          <div className="photo-tag tag-top"><Sparkles size={14}/> Developer in progress</div>
          <div className="photo-tag tag-bottom"><span className="tag-dot"/> Building with purpose</div>
          <div className="hero-index">01 <span>/ 06</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/></a>
      </section>

      <section className="about section-shell section-pad" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br/><em>Builder's mindset.</em></>} note="A quick introduction to the person behind the projects." />
        <div className="about-grid">
          <div className="about-statement"><span className="quote-mark">“</span><p>I'm a Computer Science and Engineering student interested in software development and building useful web applications.</p></div>
          <div className="about-detail">
            <p>I'm pursuing a B.E. in Computer Science and Engineering at Prathyusha Engineering College, with an expected graduation year of 2028 and a current CGPA of 8.</p>
            <p>I work with Python, JavaScript, React.js, Node.js, Express.js and MongoDB, and continue strengthening my skills through hands-on projects.</p>
            <div className="quick-facts">
              <div><span className="fact-value">2028</span><span className="fact-label">GRADUATION</span></div>
              <div><span className="fact-value">8.0</span><span className="fact-label">CGPA</span></div>
              <div><span className="fact-value">04</span><span className="fact-label">PROJECTS</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills section-shell section-pad" id="skills">
        <SectionHeading eyebrow="WHAT I WORK WITH" title={<>Tools of my <em>trade.</em></>} note="A growing toolkit for designing, developing, and shipping useful experiences." />
        <div className="skills-grid">
          {skills.map((s, i) => <article className="skill-card" key={s.group}>
            <div className="skill-card-top"><span className="skill-number">0{i + 1}</span><Code2 size={19}/></div>
            <h3>{s.group}</h3>
            <div className="skill-tags">{s.items.map(item => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section className="projects section-shell section-pad" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Things I've <em>built.</em></>} note="A selection of academic and milestone projects — each one a chance to learn by making." />
        <div className="project-list">
          {projects.map(project => <article className={`project-card ${project.featured ? 'featured' : ''}`} key={project.number}>
            <div className={`project-art art-${project.visual}`}>
              <div className="art-window">
                <div className="window-top"><i/><i/><i/><span>{project.name}</span></div>
                {project.visual === 'clean' ? <div className="mock-map"><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-pin pin-one"/><div className="map-pin pin-two"/><div className="map-panel"><b>Community reports</b><span>Track. Report. Resolve.</span><div className="mini-bars"><i/><i/><i/></div></div></div> :
                project.visual === 'finance' ? <div className="mock-finance"><small>AVAILABLE BALANCE</small><b>₹ 24,850</b><div className="finance-line"><span>Income</span><strong>+ ₹32,000</strong></div><div className="finance-line"><span>Expenses</span><strong>− ₹7,150</strong></div><div className="finance-chart"><i/><i/><i/><i/><i/><i/><i/></div></div> :
                <div className="mock-store"><div className="store-swatch swatch-one"/><div className="store-swatch swatch-two"/><div className="store-swatch swatch-three"/><b>little things,<br/>lovely finds.</b><span>DISCOVER THE COLLECTION ↗</span></div>}
              </div>
              <span className="art-glow"/>
            </div>
            <div className="project-info">
              <div className="project-meta"><span>{project.number} / 04</span><span>{project.type}</span></div>
              <h3>{project.name}</h3>
              {project.featured && <span className="featured-label"><Sparkles size={12}/> FEATURED PROJECT</span>}
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Source code <ArrowUpRight size={14}/></a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ExternalLink size={14}/></a>}
              </div>
            </div>
          </article>)}
        </div>
      </section>

      <section className="experience section-shell section-pad" id="experience">
        <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning by <em>doing.</em></>} note="Education, hands-on experience, and milestones along the way." />
        <div className="timeline">
          <article className="timeline-item"><div className="timeline-icon"><GraduationCap size={19}/></div><div className="timeline-content"><div className="timeline-date">EXPECTED 2028</div><h3>B.E. · Computer Science and Engineering</h3><p>Prathyusha Engineering College</p><span className="timeline-note">CGPA: 8.0</span></div></article>
          <article className="timeline-item"><div className="timeline-icon"><BriefcaseBusiness size={19}/></div><div className="timeline-content"><div className="timeline-date">CAREER OBJECTIVE</div><h3>Growing in software development</h3><p>Artificial Intelligence · Data Science · Web Development</p><span className="timeline-note">Eager to contribute to real-world projects, gain practical experience and continuously strengthen technical skills.</span></div></article>
        </div>
        <div className="cert-section"><div className="cert-heading"><Award size={18}/><h3>Certifications & recognition</h3></div><div className="cert-grid">
          {certifications.map(([name, org, year]) => <div className="cert-item" key={name}><span className="cert-year">{year}</span><b>{name}</b><span>{org}</span></div>)}
        </div></div>
        <div className="language-row"><span className="eyebrow">LANGUAGES</span><div><span>English · Fluent</span><span>Tamil · Fluent</span></div></div>
      </section>

      <section className="contact section-shell section-pad" id="contact">
        <div className="contact-panel">
          <div className="contact-orb"/>
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let's make<br/><em>something meaningful.</em></h2>
          <p>I'm always happy to connect, learn about opportunities, and talk about ideas worth building.</p>
          <a className="button button-primary" href="mailto:chittemnandhini@gmail.com">Say hello <ArrowUpRight size={17}/></a>
        </div>
        <div className="contact-details">
          <a href="mailto:chittemnandhini@gmail.com"><Mail size={18}/><span><small>EMAIL</small>chittemnandhini@gmail.com</span><ArrowUpRight size={15}/></a>
          <a href="tel:+919949805349"><Phone size={18}/><span><small>PHONE</small>9949805349</span><ArrowUpRight size={15}/></a>
          <div><MapPin size={18}/><span><small>LOCATION</small>Tamil Nadu, India</span></div>
          <a href="https://www.linkedin.com/in/nandhini-chittem-21a871400/" target="_blank" rel="noreferrer"><Linkedin size={18}/><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={15}/></a>
          <a href="https://github.com/chittemnandhini-darsh" target="_blank" rel="noreferrer"><Github size={18}/><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight size={15}/></a>
        </div>
      </section>
    </main>

    <footer className="footer section-shell">
      <a className="brand" href="#home"><span className="brand-mark">N.</span><span>CHITTEM NANDINI<span className="brand-dot">/</span></span></a>
      <span>Building and learning, one project at a time.</span>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
      <span className="copyright">© {new Date().getFullYear()} CHITTEM NANDINI</span>
    </footer>
  </>;
}

export default App;
