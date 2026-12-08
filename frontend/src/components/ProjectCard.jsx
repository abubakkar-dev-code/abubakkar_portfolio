import { useState } from 'react';
import projectCover from '../assets/coding-hero.jpg';
import ExternalLink from './ExternalLink.jsx';
import Icon from './Icon.jsx';

function actionLabel(label) {
  return label === 'Live link' ? 'Live demo' : label;
}

function ProjectPreview({ project }) {
  const [failedImages, setFailedImages] = useState([]);
  const images = [
    { src: project.image, alt: project.imageAlt ?? `${project.title} preview` },
    { src: project.fallbackImage, alt: project.fallbackImageAlt ?? `${project.title} preview` },
    { src: projectCover, alt: '' },
  ];
  const image = images.find(({ src }) => src && !failedImages.includes(src));
  const primary = project.links?.find(({ label }) => label === 'Live link') ?? project.links?.[0];

  return (
    <div className="project-preview">
      {image && (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          onError={() => setFailedImages((failed) => [...failed, image.src])}
        />
      )}
      {primary && (
        <a className="project-overlay" href={primary.url} target="_blank" rel="noopener noreferrer" tabIndex={-1}
          aria-label={`${actionLabel(primary.label)} for ${project.title}`}>
          {actionLabel(primary.label)} <Icon name="arrow" />
        </a>
      )}
    </div>
  );
}

export default function ProjectCard({ project, category }) {
  return (
    <article className="project-card">
      <ProjectPreview key={project.image || project.title} project={project} />
      <div className="project-copy">
        {category && <p className="project-category">{category}</p>}
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.technologies?.length > 0 && (
          <p className="project-technologies">{project.technologies.join(', ')}</p>
        )}
        {project.inProgress && <p className="project-status">In development</p>}
        {project.links?.length > 0 && (
          <div className="project-links">
            {project.links.map(({ label, url }) => (
              <ExternalLink key={label} href={url} accessibleLabel={`${actionLabel(label)} for ${project.title}`} showArrow={false}>
                {actionLabel(label)} <Icon name="arrow" />
              </ExternalLink>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
