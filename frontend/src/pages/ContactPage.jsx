import usePortfolio from '../hooks/usePortfolio.js';
import Contact from '../sections/Contact.jsx';

const resources = ['profile'];

export default function ContactPage() {
  const { profile } = usePortfolio(resources);
  const homeHref = window.location.pathname.replace(/(?:contact|form)(?:\/index\.html|\/)?$/, '');

  return <Contact profile={profile} homeHref={homeHref} />;
}
