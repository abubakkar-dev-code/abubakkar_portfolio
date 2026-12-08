import ContactForm from '../components/ContactForm.jsx';
import Icon from '../components/Icon.jsx';
import SocialLinks from '../components/SocialLinks.jsx';

export default function Contact({ profile, homeHref }) {
  const Container = homeHref ? 'main' : 'section';
  const Heading = homeHref ? 'h1' : 'h2';

  return (
    <Container id="contact" className={homeHref ? 'site-footer contact-page' : 'section site-footer'} aria-labelledby="contact-title">
      <div className="shell footer-inner">
        <div className="contact-copy" data-reveal>
          {homeHref && <a className="contact-back" href={homeHref}>← Back to portfolio</a>}
          <Heading id="contact-title">Let’s get in touch.</Heading>
          <p>Have a project or a role in mind? Send me a message.</p>
          <div className="contact-details">
            <a className="contact-email" href={`mailto:${profile.email}`}><Icon name="mail" />{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}><Icon name="phone" />{profile.phone}</a>
            <SocialLinks links={profile.socialLinks} />
          </div>
        </div>
        <div className="contact-form-panel" data-reveal><ContactForm /></div>
        <div className="footer-bottom">
          <span>{[profile.name, profile.location].filter(Boolean).join(' · ')}</span>
          {!homeHref && <a href="#home">Back to top <Icon name="up" /></a>}
        </div>
      </div>
    </Container>
  );
}
