import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const motionQuery = '(prefers-reduced-motion: no-preference)';

export default function usePortfolioMotion(scope, layoutKey) {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(motionQuery, () => {
      if (window.location.hash && window.location.hash !== '#home') return;
      if (window.scrollY > window.innerHeight / 2) return;

      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-field', { xPercent: -12, duration: 0.85 }, 0)
        .from('.hero-visual', { opacity: 0, x: -22, duration: 0.85 }, 0.08)
        .from('.hero-image', { clipPath: 'inset(0 100% 0 0)', duration: 0.82 }, 0.1)
        .from('.hero h1 span', { yPercent: 106, duration: 0.72 }, 0.22)
        .from('[data-hero-item]', { opacity: 0, y: 13, duration: 0.5, stagger: 0.065 }, 0.3)
        .from('.hero-scroll', { opacity: 0, duration: 0.4 }, 0.7);
    }, scope);

    return () => media.revert();
  }, { scope });

  useGSAP(() => {
    const media = gsap.matchMedia();
    const select = gsap.utils.selector(scope);

    gsap.to('.scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        start: 0,
        end: () => Math.max(1, ScrollTrigger.maxScroll(window)),
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    media.add(motionQuery, () => {
      const groups = [
        { selector: '.about-layout', items: '[data-reveal]' },
        { selector: '.skills-list', items: '.skill-group', stagger: 0.09, start: 'top 87%' },
        { selector: '.footer-inner', items: '[data-reveal]' },
      ];

      for (const { selector, items, stagger = 0.12, start = 'top 83%' } of groups) {
        const [section] = select(selector);
        if (section.getBoundingClientRect().top < window.innerHeight * 0.5) continue;

        gsap.from([...section.querySelectorAll(items)], {
          opacity: 0.48,
          y: 24,
          duration: 0.58,
          stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start, once: true },
        });
      }

      for (const item of select('#skills .section-heading, #projects [data-reveal], #experience .section-heading')) {
        if (item.getBoundingClientRect().top < window.innerHeight * 0.55) continue;
        gsap.from(item, {
          opacity: 0.48,
          y: 22,
          duration: 0.58,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 92%', once: true },
        });
      }

      const [timeline] = select('#experience .timeline-wrap');
      gsap.from(timeline.querySelector('.timeline-progress'), {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 76%', end: 'bottom 72%', scrub: true },
      });

      for (const item of timeline.querySelectorAll('li')) {
        if (item.getBoundingClientRect().top < window.innerHeight * 0.55) continue;
        gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 77%', once: true } })
          .from(item.querySelector('.timeline-marker'), { scale: 0.45, opacity: 0.35, duration: 0.38 })
          .from([...item.querySelectorAll('.dates, .timeline-copy')], { x: 16, opacity: 0.46, duration: 0.45 }, '<0.08');
      }
    }, scope);

    media.add(`${motionQuery} and (min-width: 841px)`, () => {
      for (const container of select('.hero-image, .about-image')) {
        const [image] = container.getElementsByTagName('img');
        gsap.fromTo(image, { yPercent: -3, scale: 1.1 }, {
          yPercent: 3,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: { trigger: container, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }

      gsap.to('.hero-field', {
        '--field-shift': '14px',
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        immediateRender: false,
      });
    }, scope);

    media.add(`${motionQuery} and (hover: hover) and (pointer: fine)`, () => {
      const listeners = [];
      for (const target of select('.button, .skill-item, .social-links a')) {
        const effect = gsap.to(target, {
          y: -3,
          duration: 0.3,
          ease: 'power2.out',
          paused: true,
        });
        const enter = () => effect.play();
        const leave = () => effect.reverse();
        target.addEventListener('pointerenter', enter);
        target.addEventListener('pointerleave', leave);
        listeners.push(() => {
          target.removeEventListener('pointerenter', enter);
          target.removeEventListener('pointerleave', leave);
        });
      }
      return () => listeners.forEach((remove) => remove());
    }, scope);

    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    const [main] = select('main');
    observer.observe(main);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.revert();
    };
  }, { scope, dependencies: [layoutKey], revertOnUpdate: true });
}
