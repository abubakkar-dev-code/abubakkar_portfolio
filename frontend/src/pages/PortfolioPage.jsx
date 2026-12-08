import { useRef } from 'react';
import Header from '../components/Header.jsx';
import TimelineSection from '../components/TimelineSection.jsx';
import { certifications, navigation } from '../data/portfolio.js';
import usePortfolio from '../hooks/usePortfolio.js';
import usePortfolioMotion from '../hooks/usePortfolioMotion.js';
import About from '../sections/About.jsx';
import Contact from '../sections/Contact.jsx';
import Hero from '../sections/Hero.jsx';
import Projects from '../sections/Projects.jsx';
import Skills from '../sections/Skills.jsx';

export default function PortfolioPage() {
  const { profile, projects, skills, experience, education, resume } = usePortfolio();
  const portfolio = useRef(null);
  const layoutKey = JSON.stringify([
    projects.map(({ id, title, image }) => [id, title, image]),
    skills,
    experience.map(({ id, title }) => [id, title]),
    education.length,
  ]);

  usePortfolioMotion(portfolio, layoutKey);

  return (
    <div ref={portfolio}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header name={profile.name} navigation={navigation} />
      <main id="main" tabIndex={-1}>
        <Hero profile={profile} resume={resume} />
        <About profile={profile} education={education} certifications={certifications} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <TimelineSection id="experience" title="Experience" entries={experience} />
        <Contact profile={profile} />
      </main>
    </div>
  );
}
