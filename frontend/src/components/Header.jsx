import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import useActiveSection from '../hooks/useActiveSection.js';
import Icon from './Icon.jsx';

const mobileQuery = '(max-width: 840px)';
const motionQuery = '(prefers-reduced-motion: no-preference)';

export default function Header({ name, navigation }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(mobileQuery).matches);
  const header = useRef(null);
  const nav = useRef(null);
  const indicator = useRef(null);
  const menuToggle = useRef(null);
  const drawer = useRef(null);
  const activeSection = useActiveSection(navigation);

  useEffect(() => {
    const media = window.matchMedia(mobileQuery);
    function handleChange(event) {
      setIsMobile(event.matches);
      setMenuOpen(false);
    }
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(`${mobileQuery} and ${motionQuery}`, () => {
      const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .fromTo(nav.current, { xPercent: 105 }, { xPercent: 0, duration: 0.34 })
        .fromTo('.drawer-backdrop', { opacity: 0 }, { opacity: 1, duration: 0.27 }, 0)
        .from('.site-nav a', { x: 14, opacity: 0.5, duration: 0.22, stagger: 0.028 }, 0.1);
      drawer.current = timeline;
      if (menuToggle.current.getAttribute('aria-expanded') === 'true') timeline.progress(1);
      return () => { drawer.current = null; };
    }, header);

    media.add({ desktop: '(min-width: 841px)', motion: motionQuery }, ({ conditions }) => {
      if (!conditions.desktop) return;
      const navigationNode = nav.current;
      const line = indicator.current;
      const duration = conditions.motion ? 0.3 : 0;
      const move = gsap.quickTo(line, 'x', { duration, ease: 'power2.out' });
      const stretch = gsap.quickTo(line, 'width', { duration, ease: 'power2.out' });
      let positioned = false;

      function position() {
        const link = navigationNode.querySelector('[aria-current]');
        if (!link) return;
        if (positioned) {
          move(link.offsetLeft);
          stretch(link.offsetWidth);
        } else {
          gsap.set(line, { x: link.offsetLeft, width: link.offsetWidth, opacity: 1 });
          positioned = true;
        }
      }

      const mutation = new MutationObserver(position);
      mutation.observe(navigationNode, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
      const resize = new ResizeObserver(position);
      resize.observe(navigationNode);
      position();

      return () => {
        mutation.disconnect();
        resize.disconnect();
      };
    }, header);

    return () => media.revert();
  }, { scope: header });

  useEffect(() => {
    if (menuOpen) drawer.current?.play();
    else drawer.current?.reverse();
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuToggle.current?.focus();
  }

  function followLink(event) {
    if (!menuOpen) return;
    setMenuOpen(false);
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    target?.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
  }

  return (
    <header
      className="site-header"
      ref={header}
      data-open={menuOpen}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) closeMenu();
      }}
      onBlur={(event) => {
        if (menuOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <div className="scroll-progress" aria-hidden="true" />
      <div className="shell header-inner">
        <a className="brand" href="#home" onClick={followLink}>
          <span className="brand-mark" aria-hidden="true">{name.trim().split(/\s+/).map((word) => word[0]).slice(0, 2).join('')}</span>
          <span>{name}</span>
        </a>
        <button
          className="menu-toggle"
          ref={menuToggle}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <div className="drawer-backdrop" aria-hidden="true" onClick={closeMenu} />
        <nav id="main-nav" ref={nav} className="site-nav" aria-label="Main navigation" inert={isMobile && !menuOpen}>
          <span className="nav-indicator" ref={indicator} aria-hidden="true" />
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={followLink}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
