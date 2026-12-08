import { useEffect, useState } from 'react';
import { defaultProfile, featuredProjects, previousProject } from './portfolio-data.js';

function webUrl(value) {
  if (typeof value !== 'string') return;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    // Ignore malformed URLs from API records.
  }
}

function projectKey(title) {
  return title.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function getAdditionalProjects(projects) {
  const titles = new Set(featuredProjects.map(({ title }) => projectKey(title)));
  const previousProjectKey = projectKey(previousProject.title);
  const additionalProjects = [];

  for (const project of projects) {
    if (typeof project?.title !== 'string' || !project.title.trim()) continue;
    const key = projectKey(project.title);
    const isFeatured = key.includes('ecommerce') || key.includes('jobportal');
    if (isFeatured || titles.has(key)) continue;

    titles.add(key);
    additionalProjects.push({
      title: project.title,
      category: key === previousProjectKey ? previousProject.category : 'other',
      description: project.shortDescription || project.description,
      image: webUrl(project.images?.[0]),
      technologies: Array.isArray(project.technologies) ? project.technologies : [],
      inProgress: /^on[ -]?going$/i.test(project.status),
      links: [
        { label: 'Live link', url: webUrl(project.liveDemo) },
        { label: 'GitHub', url: webUrl(project.githubUrl) },
      ].filter((link) => link.url),
    });
  }

  if (!titles.has(previousProjectKey)) {
    additionalProjects.push(previousProject);
  }

  return additionalProjects;
}

const apiUrl = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '/api' : '')).replace(/\/$/, '');

async function getData(endpoint, signal) {
  const response = await fetch(`${apiUrl}/${endpoint}`, { signal });
  if (!response.ok) return undefined;
  return (await response.json()).data;
}

export function usePortfolio() {
  const [profile, setProfile] = useState(defaultProfile);
  const [additionalProjects, setAdditionalProjects] = useState([previousProject]);

  useEffect(() => {
    if (!apiUrl) return;

    const controller = new AbortController();
    getData('profile', controller.signal).then((data) => {
      if (!data || controller.signal.aborted) return;
      const socialLinks = Array.isArray(data.socialLinks) ? data.socialLinks.filter(webUrl) : [];
      setProfile({
        email: typeof data.email === 'string' && data.email.trim() ? data.email : defaultProfile.email,
        phone: typeof data.phone === 'string' && data.phone.trim() ? data.phone : defaultProfile.phone,
        socialLinks: socialLinks.length ? socialLinks : defaultProfile.socialLinks,
      });
    }).catch(() => {
      // Keep the local contact details if the API is unavailable.
    });

    getData('projects', controller.signal).then((data) => {
      if (Array.isArray(data) && !controller.signal.aborted) {
        setAdditionalProjects(getAdditionalProjects(data));
      }
    }).catch(() => {
      // Keep the local projects if the API is unavailable.
    });

    return () => controller.abort();
  }, []);

  return { profile, projects: [...featuredProjects, ...additionalProjects] };
}
