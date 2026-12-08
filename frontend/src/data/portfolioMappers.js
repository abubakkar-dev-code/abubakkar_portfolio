import { defaultProfile, defaultResume, projects, skills } from './portfolio.js';

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function textList(values) {
  return Array.isArray(values) ? [...new Set(values.map(cleanText).filter(Boolean))] : [];
}

function webUrl(value) {
  try {
    const url = new URL(cleanText(value));
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    // Skip missing or malformed URLs.
  }
}

function byOrder(left, right) {
  return (left.order ?? 0) - (right.order ?? 0);
}

export function mapProfile(record) {
  if (!record) return defaultProfile;

  const about = cleanText(record.aboutDescription);
  const socialLinks = textList(record.socialLinks).map(webUrl).filter(Boolean);

  return {
    name: cleanText(record.name) || defaultProfile.name,
    role: cleanText(record.role) || defaultProfile.role,
    location: cleanText(record.location) || defaultProfile.location,
    about: about ? about.split(/\n\s*\n/) : defaultProfile.about,
    email: cleanText(record.email) || defaultProfile.email,
    phone: cleanText(record.phone) || defaultProfile.phone,
    image: webUrl(record.profileImg),
    socialLinks: socialLinks.length ? [...new Set(socialLinks)] : defaultProfile.socialLinks,
  };
}

export function mapResume(record) {
  const url = webUrl(record?.url);
  return url ? { url, external: true } : defaultResume;
}

function projectKey(title) {
  const key = title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return key === 'jobportal' || key === 'aijobportal' ? 'aipoweredjobportal' : key;
}

export function mapProjects(records) {
  if (!Array.isArray(records)) return projects;

  const localProjects = new Map(projects.map((project) => [projectKey(project.title), project]));
  const merged = new Map();

  for (const record of records) {
    const title = cleanText(record?.title);
    if (!title) continue;

    const key = projectKey(title) || title;
    if (merged.has(key)) continue;

    const local = localProjects.get(key);
    const image = Array.isArray(record.images) ? record.images.map(webUrl).find(Boolean) : undefined;
    const technologies = textList(record.technologies);
    const links = [
      { label: 'Live link', url: webUrl(record.liveDemo) || local?.links?.find(({ label }) => label === 'Live link')?.url },
      { label: 'GitHub', url: webUrl(record.githubUrl) || local?.links?.find(({ label }) => label === 'GitHub')?.url },
    ].filter(({ url }) => url);

    merged.set(key, {
      id: record._id,
      title,
      category: local?.category ?? 'other',
      description: cleanText(record.description) || cleanText(record.shortDescription)
        || local?.description || 'Project details are coming soon.',
      image: image || local?.image,
      imageAlt: image ? undefined : local?.imageAlt,
      fallbackImage: image ? local?.image : undefined,
      fallbackImageAlt: image ? local?.imageAlt : undefined,
      preview: local?.preview,
      technologies: technologies.length ? technologies : local?.technologies,
      inProgress: record.status ? /^on[ -]?going$/i.test(record.status) : local?.inProgress,
      links,
    });
  }

  for (const [key, project] of localProjects) {
    if (!merged.has(key)) merged.set(key, project);
  }

  return [...merged.values()];
}

export function mapSkills(records, categories) {
  if (!Array.isArray(records)) return skills;

  const categoriesById = new Map((Array.isArray(categories) ? categories : [])
    .filter(Boolean).map((category) => [category._id, category]));
  const groups = new Map(skills.map(({ category, items }, index) =>
    [category, { category, order: index, items: new Map(items.map((item) => [item.toLowerCase(), item])) }]));
  const groupBySkill = new Map(skills.flatMap(({ category, items }) =>
    items.map((item) => [item.toLowerCase(), category])));

  for (const record of records.filter(Boolean).sort(byOrder)) {
    const name = cleanText(record.name);
    if (!name) continue;

    const category = categoriesById.get(record.category?._id ?? record.category) ?? record.category;
    const label = cleanText(category?.name);
    const matchingGroup = skills.find(({ category: group }) => group.toLowerCase() === label.toLowerCase());
    const categoryName = groupBySkill.get(name.toLowerCase()) ?? matchingGroup?.category
      ?? (label.toLowerCase() === 'ai tools' ? 'AI tools and integration' : label || 'Other skills');
    if (!groups.has(categoryName)) {
      groups.set(categoryName, { category: categoryName, order: skills.length + (category?.order ?? Infinity), items: new Map() });
    }
    const items = groups.get(categoryName).items;
    if (!items.has(name.toLowerCase())) items.set(name.toLowerCase(), name);
  }

  return [...groups.values()].sort(byOrder).map(({ category, items }) => ({ category, items: [...items.values()] }));
}

function year(value) {
  if (!value) return '';
  const date = new Date(String(value));
  return Number.isNaN(date.valueOf()) ? '' : String(date.getUTCFullYear());
}

function yearRange(start, end, ongoing = '') {
  const startYear = year(start);
  const endYear = year(end);
  if (!startYear || startYear === endYear) return endYear;
  return [startYear, endYear || ongoing].filter(Boolean).join('–');
}

export function mapExperience(records) {
  if (!Array.isArray(records)) return [];

  return records.filter((record) => cleanText(record?.role)).map((record) => ({
    id: record._id,
    title: cleanText(record.role),
    dates: yearRange(record.startDate, record.endDate, 'present'),
    organization: [cleanText(record.company), cleanText(record.location)].filter(Boolean).join(' · '),
    details: cleanText(record.description),
    technologies: textList(record.technologies),
  }));
}

export function mapEducation(records) {
  if (!Array.isArray(records)) return [];

  return records.filter((record) => cleanText(record?.degree) || cleanText(record?.degeree))
    .sort(byOrder)
    .map((record) => ({
      id: record._id,
      title: cleanText(record.degree) || cleanText(record.degeree),
      dates: yearRange(record.startYear, record.endYear),
      organization: cleanText(record.institution),
      details: cleanText(record.field),
    }));
}
