import { useEffect, useRef, useState } from 'react';
import ExternalLink from '../components/ExternalLink.jsx';
import Icon from '../components/Icon.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projectCategories } from '../data/portfolio.js';

const categoryLabels = new Map(projectCategories.map(({ id, label }) => [id, label]));
const repositories = 'https://github.com/abubakkar-dev-code?tab=repositories';

export default function Projects({ projects }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const canScroll = !edges.start || !edges.end;

  useEffect(() => {
    const node = track.current;

    function updateEdges() {
      const start = node.scrollLeft <= 1;
      const end = node.scrollWidth - node.clientWidth - node.scrollLeft <= 1;
      setEdges((current) => current.start === start && current.end === end ? current : { start, end });
    }

    const observer = new ResizeObserver(updateEdges);
    observer.observe(node);
    node.addEventListener('scroll', updateEdges, { passive: true });
    updateEdges();

    return () => {
      observer.disconnect();
      node.removeEventListener('scroll', updateEdges);
    };
  }, [projects.length]);

  function move(direction) {
    const node = track.current;
    const origin = node.firstElementChild.getBoundingClientRect().left;
    const offsets = Array.from(node.children, (card) => card.getBoundingClientRect().left - origin);
    const next = direction < 0
      ? offsets.findLast((offset) => offset < node.scrollLeft - 1) ?? 0
      : offsets.find((offset) => offset > node.scrollLeft + 1) ?? node.scrollWidth;

    node.scrollTo({ left: next });
  }

  function handleTrackKey(event) {
    if (event.target !== event.currentTarget || !canScroll) return;

    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      track.current.scrollTo({ left: event.key === 'Home' ? 0 : track.current.scrollWidth });
    }
  }

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className="projects-shell">
        <div className="projects-heading" data-reveal>
          <div>
            <p className="projects-label">Portfolio</p>
            <h2 id="projects-title">My latest <span>projects</span></h2>
          </div>
          {canScroll && (
            <div className="project-controls">
              <button type="button" aria-label="Previous project" aria-controls="project-track" aria-disabled={edges.start} onClick={() => !edges.start && move(-1)}>
                <Icon name="arrow" />
              </button>
              <button type="button" aria-label="Next project" aria-controls="project-track" aria-disabled={edges.end} onClick={() => !edges.end && move(1)}>
                <Icon name="arrow" />
              </button>
            </div>
          )}
        </div>
        <div
          className="project-track"
          ref={track}
          id="project-track"
          role="region"
          aria-label="Project cards"
          tabIndex={canScroll ? 0 : undefined}
          onKeyDown={handleTrackKey}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id || project.title} project={project} category={categoryLabels.get(project.category)} />
          ))}
        </div>
        <div className="projects-footer">
          <ExternalLink href={repositories} accessibleLabel="Explore more projects on GitHub" showArrow={false}>
            Explore more <Icon name="arrow" />
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
