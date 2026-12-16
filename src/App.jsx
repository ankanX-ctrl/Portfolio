import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Check,
  Code2,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import Reveal from './components/Reveal.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import { education, profile, projects, skillGroups } from './data/portfolio.js';

const socialProfiles = [
  { label: 'Facebook', href: profile.links.facebook, icon: Facebook },
  { label: 'Instagram', href: profile.links.instagram, icon: Instagram },
  { label: 'GitHub', href: profile.links.github, icon: Github },
  { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin },
];

function Hero() {
  const reduceMotion = useReducedMotion();
  const enter = (delay) => reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid page-shell">
        <div className="hero-copy">
          <motion.p className="eyebrow hero-eyebrow" {...enter(0.1)}>
            <span className="status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES
          </motion.p>
          <motion.h1 id="hero-title" {...enter(0.2)}>
            Building the web,<br />
            <span>one thoughtful</span><br />
            experience at a time.
          </motion.h1>
          <motion.p className="hero-intro" {...enter(0.32)}>
            I&apos;m <strong>{profile.name}</strong> — a Computer Science &amp; Engineering
            student and entry-level web developer, interested in creating responsive,
            user-friendly applications.
          </motion.p>
          <motion.div className="hero-actions" {...enter(0.43)}>
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="button button-text" href="#contact">
              Get in touch <ArrowDown size={16} />
            </a>
          </motion.div>
          <motion.div className="hero-socials" {...enter(0.5)} role="group" aria-label="Social profiles">
            {socialProfiles.filter((social) => social.href).map(({ label, href, icon: Icon }) => (
              <a
                href={href}
                key={label}
                aria-label={`${label} profile (opens in a new tab)`}
                title={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={17} />
              </a>
            ))}
          </motion.div>
          <motion.div className="hero-footnote" {...enter(0.58)}>
            <span>BASED IN</span>
            <p><MapPin size={14} /> Hooghly, West Bengal, India</p>
          </motion.div>
        </div>
        <motion.div
          className="hero-portrait"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-halo" />
          <div className="portrait-frame">
            <img src={profile.image} alt="Ankan Adak" />
            <div className="portrait-caption">
              <span className="portrait-caption-mark">AA</span>
              <span><b>ANKAN ADAK</b><small>DEVELOPER IN THE MAKING</small></span>
            </div>
          </div>
          <motion.div
            className="portrait-float"
            animate={reduceMotion ? undefined : { y: [0, -9, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="portrait-float-image">
              <img src={profile.image} alt="" />
            </div>
            <span>REAL PERSON.<br /><b>REAL POTENTIAL.</b></span>
          </motion.div>
          <div className="portrait-vertical-label" aria-hidden="true">CSE / 2023 — 2027</div>
        </motion.div>
      </div>
      <div className="hero-bottom page-shell">
        <span>SCROLL TO EXPLORE</span>
        <a href="#about" aria-label="Scroll to About section"><ArrowDown size={16} /></a>
        <span>01 — 06</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="page-shell">
        <SectionHeading
          number="01"
          eyebrow="A LITTLE ABOUT ME"
          title={<>Curious by nature.<br /><span>Developer by direction.</span></>}
          description="I’m building a strong foundation in web development and software engineering—one project and problem at a time."
        />
        <div className="about-grid">
          <Reveal className="about-statement">
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>
              A final-year Computer Science undergraduate who enjoys turning ideas
              into responsive, user-friendly web experiences.
            </p>
            <span className="statement-signature">ANKAN ADAK <i>·</i> CSE STUDENT</span>
          </Reveal>
          <Reveal className="about-body" delay={0.1}>
            <p>
              My current toolkit spans frontend and backend development, from
              React interfaces to Node.js and database-backed applications. I
              value clear thinking, steady learning, and building with the people
              around me.
            </p>
            <p>
              I’m seeking an entry-level web developer opportunity where I can
              contribute to real-world software projects while continuing to
              grow my technical expertise.
            </p>
            <div className="personal-traits">
              {['Team player', 'Analytical problem solver', 'Quick learner', 'Punctual'].map((trait) => (
                <span key={trait}><Check size={13} /> {trait}</span>
              ))}
            </div>
            <div className="interests">
              <span>OFF THE SCREEN</span>
              <p>Web application engineering <i>·</i> AI tools <i>·</i> Competitive programming <i>·</i> Cricket</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="page-shell">
        <SectionHeading
          number="02"
          eyebrow="THE TOOLKIT"
          title={<>Skills I’m building<br /><span>with every project.</span></>}
          description="A practical mix of programming languages, web technologies, and core computer science concepts."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-card" key={group.title} delay={index * 0.06}>
              <div className="skill-card-top">
                <span className="skill-number">0{index + 1}</span>
                <Code2 size={17} />
              </div>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="page-shell">
        <SectionHeading
          number="03"
          eyebrow="SELECTED PROJECTS"
          title={<>Ideas made<br /><span>into interfaces.</span></>}
          description="A selection of projects from my resume. Project details are kept to what’s documented—more will be added as each project evolves."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index % 2 ? 0.1 : 0}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
        <p className="project-note">
          <span>*</span> Artwork is illustrative, not project screenshots. Repository and live demo URLs were not included in the resume.
        </p>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="page-shell">
        <SectionHeading
          number="04"
          eyebrow="EDUCATION"
          title={<>Learning the<br /><span>foundations.</span></>}
          description="My academic path in Computer Science and the studies that led here."
        />
        <div className="education-layout">
          <Reveal className="education-intro">
            <div className="education-monogram">C<span>S</span></div>
            <p>Computer Science<br />&amp; Engineering</p>
            <span>ACADEMIC JOURNEY / 2021 — 2027</span>
          </Reveal>
          <div className="education-list">
            {education.map((item, index) => (
              <Reveal className="education-item" key={item.qualification} delay={index * 0.08}>
                <div className="education-year">{item.period}</div>
                <div className="education-info">
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                  <span>{item.result}</span>
                </div>
                <span className="education-item-index">0{index + 1}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSolving() {
  return (
    <section className="section problem-section">
      <div className="page-shell problem-grid">
        <Reveal className="problem-copy">
          <p className="eyebrow"><span>05</span> / HOW I THINK</p>
          <h2>Break it down.<br /><span>Build it better.</span></h2>
          <p>
            Data Structures &amp; Algorithms and Object-Oriented Programming are
            part of my foundation. I approach unfamiliar challenges with
            curiosity, analytical thinking, and a willingness to learn.
          </p>
        </Reveal>
        <Reveal className="problem-art" delay={0.12}>
          <div className="problem-art-top"><span>THINKING / PROCESS</span><span>01 — 04</span></div>
          <div className="process-line">
            {['Understand', 'Break down', 'Build', 'Refine'].map((step, index) => (
              <div className="process-step" key={step}>
                <span>0{index + 1}</span><b>{step}</b>
              </div>
            ))}
          </div>
          <div className="problem-art-bottom"><span>DSA</span><span>OOP</span><span>PROBLEM SOLVING</span></div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const emailSubject = encodeURIComponent('Hello Ankan — opportunity to connect');

  return (
    <section className="section contact-section" id="contact">
      <div className="page-shell">
        <Reveal className="contact-panel">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-content">
            <p className="eyebrow"><span>06</span> / CONTACT</p>
            <h2>Let’s build<br /><span>something useful.</span></h2>
            <p className="contact-copy">
              Open to entry-level web developer opportunities and conversations
              about building thoughtful software.
            </p>
            <a className="button button-primary contact-cta" href={`mailto:${profile.email}?subject=${emailSubject}`}>
              Say hello <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}><Mail size={17} /><span>{profile.email}</span><ArrowUpRight size={15} /></a>
            <a href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}><Phone size={17} /><span>{profile.phone}</span><ArrowUpRight size={15} /></a>
            <div><MapPin size={17} /><span>{profile.location}</span></div>
            {socialProfiles.filter((social) => social.href).map(({ label, href, icon: Icon }) => (
              <a href={href} key={label} target="_blank" rel="noreferrer">
                <Icon size={17} /><span>{label}</span><ArrowUpRight size={15} />
              </a>
            ))}
          </div>
          <AtSign className="contact-watermark" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 560);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a className="wordmark footer-wordmark" href="#home" aria-label="Back to home">AA<span className="wordmark-dot">.</span></a>
        <p>Designed with intention. Built by Ankan.</p>
        <span>© {new Date().getFullYear()} ANKAN ADAK</span>
      </div>
      <a
        className={`back-to-top${showTop ? ' back-to-top-visible' : ''}`}
        href="#home"
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={18} />
      </a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="cosmic-sky" aria-hidden="true">
        <span className="shooting-star shooting-star-one" />
        <span className="shooting-star shooting-star-two" />
      </div>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <ProblemSolving />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
