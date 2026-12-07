import { useState } from 'react';
import codingHero from '../assets/coding-hero.jpg';
import resume from '../assets/ABUBAKKAR A.pdf';
import { experience, navigation, skills } from './portfolio-data.js';
import { usePortfolio } from './usePortfolio.js';

function ExternalLink({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">A</span>
          Abubakkar A
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="main-nav" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Home() {
  return (
    <section className="hero shell" id="home" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" />Available for opportunities</p>
        <h1 id="home-title">Building for<br />the web.</h1>
        <p className="hero-intro">
          I’m <strong>Abubakkar A</strong>, a full-stack developer in Chennai. I build MERN applications and explore how AI can make them more useful.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View projects <span aria-hidden="true">↓</span></a>
          <a className="button button-secondary" href={resume} download>Download résumé</a>
        </div>
      </div>
      <img
        className="hero-image"
        src={codingHero}
        alt="Laptop displaying React code in a dark editor"
        width="1024"
        height="1024"
        fetchPriority="high"
      />
    </section>
  );
}

function About() {
  return (
    <section className="section split-section" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <div className="about-copy">
        <p>I build applications from the interface through to the API and database. My work includes responsive React interfaces, mobile apps with React Native, and backend services with Node.js and MongoDB.</p>
        <p>I’m currently developing my skills in system design, AWS, and AI engineering.</p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section split-section" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <div className="skills-list">
        {skills.map(({ category, items }) => (
          <div className="skill-group" key={category}>
            <h3>{category}</h3>
            <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectPreview({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (project.image && !imageFailed) {
    return (
      <div className={project.preview === "shop" ? "project-preview screenshot shop-preview" : "project-preview screenshot"}>
        <img src={project.image} alt={project.imageAlt ?? `${project.title} screenshot`} loading="lazy" onError={() => setImageFailed(true)} />
      </div>
    );
  }

  if (project.preview === 'shop') {
    return <div className="project-preview shop-preview" aria-hidden="true"><div className="shop-bag"><span /></div></div>;
  }

  if (project.preview === 'jobs') {
    return (
      <div className="project-preview jobs-preview" aria-hidden="true">
        <div className="job-sheet"><span /><span /><span /><b>✦</b></div>
      </div>
    );
  }

  return null;
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectPreview key={project.image || project.title} project={project} />
      <div className="project-copy">
        <h3>{project.title}</h3>
        {project.description && <p>{project.description}</p>}
        {project.technologies?.length > 0 && (
          <ul className="tags">
            {project.technologies.map((tech, index) => <li key={`${tech}-${index}`}>{tech}</li>)}
          </ul>
        )}
        {project.inProgress ? (
          <p className="project-status"><span aria-hidden="true" />In development</p>
        ) : project.links?.length > 0 && (
          <div className="project-links">
            {project.links.map(({ label, url }) => <ExternalLink key={label} href={url}>{label}</ExternalLink>)}
          </div>
        )}
      </div>
    </article>
  );
}

function Projects({ projects }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section split-section" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol className="timeline">
        {experience.map(({ dates, title, organization, details }) => (
          <li key={dates}>
            <p className="dates">{dates}</p>
            <div>
              <h3>{title}</h3>
              {organization && <p className="organization">{organization}</p>}
              {details && <p>{details}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function socialLabel(url) {
  const site = new URL(url).hostname.replace(/^www\./, '');
  if (site === 'github.com') return 'GitHub';
  if (site === 'linkedin.com') return 'LinkedIn';
  return site;
}

function Contact({ profile }) {
  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <div className="shell footer-inner">
        <div>
          <h2 id="contact-title">Let’s get in touch.</h2>
          <p>Have a project or a role in mind?</p>
        </div>
        <div className="contact-details">
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>{profile.phone}</a>
          <div className="social-links">
            {profile.socialLinks.map((url) => <ExternalLink key={url} href={url}>{socialLabel(url)}</ExternalLink>)}
          </div>
        </div>
        <div className="footer-bottom"><span>Abubakkar A · Chennai, India</span><a href="#home">Back to top ↑</a></div>
      </div>
    </footer>
  );
}

export default function App() {
  const { profile, projects } = usePortfolio();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Home />
        <div className="shell">
          <About />
          <Skills />
          <Projects projects={projects} />
          <Experience />
        </div>
      </main>
      <Contact profile={profile} />
    </>
  );
}