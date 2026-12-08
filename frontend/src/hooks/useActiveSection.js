import { useEffect, useState } from 'react';

export default function useActiveSection(navigation) {
  const [activeSection, setActiveSection] = useState(() => {
    const id = window.location.hash.slice(1);
    return navigation.some((item) => item.id === id) ? id : 'home';
  });

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id));
    const [firstSection] = sections;
    const lastSection = sections.at(-1);
    const nav = document.getElementById('main-nav');
    const currentAnchor = () => sections.find(({ id }) => `#${id}` === window.location.hash);
    let anchor = currentAnchor();
    let wasAtBottom = false;

    function updateActiveSection() {
      const { scrollHeight, clientHeight } = document.documentElement;
      const atBottom = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 1;

      // Near the bottom, multiple anchors can scroll to the same position.
      if (wasAtBottom && !atBottom) anchor = undefined;
      wasAtBottom = atBottom;
      const marker = parseFloat(getComputedStyle(firstSection).scrollMarginTop) + 1;
      const visibleSection = sections.findLast((section) => section.getBoundingClientRect().top <= marker);
      const bottomSection = anchor && anchor.getBoundingClientRect().top > marker ? anchor : lastSection;
      setActiveSection((atBottom ? bottomSection : visibleSection ?? firstSection).id);
    }

    function handleHashChange() {
      anchor = currentAnchor();
      wasAtBottom = false;
      updateActiveSection();
    }

    function handleNavClick(event) {
      // Clicking the same hash again does not fire a hashchange event.
      if (event.target.closest('a')?.hash === window.location.hash) handleHashChange();
    }

    anchor?.scrollIntoView({ behavior: 'instant' });
    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    window.addEventListener('hashchange', handleHashChange);
    nav.addEventListener('click', handleNavClick);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('hashchange', handleHashChange);
      nav.removeEventListener('click', handleNavClick);
    };
  }, [navigation]);

  return activeSection;
}
