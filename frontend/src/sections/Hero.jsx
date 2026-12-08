import DeveloperImage from '../components/DeveloperImage.jsx';
import Icon from '../components/Icon.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import { defaultResume } from '../data/portfolio.js';

export default function Hero({ profile, resume }) {
  const role = profile.role.replace(/^(a|an)\s+/i, '');
  const title = role.toLowerCase() === 'full-stack developer'
    ? 'Full-Stack Developer'
    : role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <section className="hero" id="home" aria-labelledby="home-title">
      <div className="hero-field" aria-hidden="true" />
      <div className="shell hero-inner">
        <figure className="hero-visual">
          <div className="hero-image">
            <DeveloperImage profile={profile} priority />
          </div>
        </figure>
        <div className="hero-copy">
          <p className="availability" data-hero-item><span aria-hidden="true" />Available for opportunities</p>
          <h1 id="home-title"><span>{profile.name}</span></h1>
          <p className="hero-role" data-hero-item>{title} <span>AI integration</span></p>
          <p className="hero-intro" data-hero-item>I build React interfaces and Node.js APIs, and explore how AI can make those applications more useful.</p>
          {profile.location && <p className="hero-location" data-hero-item>{profile.location}</p>}
          <div className="hero-actions" data-hero-item>
            <a className="button button-primary" href="#projects">View Projects <Icon name="arrow" /></a>
            <a
              className="button button-secondary"
              href={resume.external ? defaultResume.url : resume.url}
              download
            >
              <Icon name="download" />Download Résumé
            </a>
            {resume.external && (
              <a className="button button-secondary" href={resume.url} target="_blank" rel="noopener noreferrer">View Résumé</a>
            )}
          </div>
        </div>
        <div className="hero-socials" data-hero-item>
          <SocialLinks links={profile.socialLinks} compact />
        </div>
        <a className="hero-scroll" href="#about"><Icon name="down" /><span>About me</span></a>
      </div>
    </section>
  );
}
