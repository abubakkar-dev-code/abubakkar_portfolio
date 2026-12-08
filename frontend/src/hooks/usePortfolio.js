import { useEffect, useMemo, useState } from 'react';
import { experience } from '../data/portfolio.js';
import { mapEducation, mapExperience, mapProfile, mapProjects, mapResume, mapSkills } from '../data/portfolioMappers.js';
import { getPortfolioResource } from '../services/portfolioApi.js';

const endpoints = ['profile', 'projects', 'skill', 'category', 'experience', 'education', 'uploads'];

export default function usePortfolio(requestedEndpoints = endpoints) {
  const [resources, setResources] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    for (const endpoint of requestedEndpoints) {
      getPortfolioResource(endpoint, controller.signal).then((data) => {
        if (!controller.signal.aborted) {
          setResources((current) => ({ ...current, [endpoint]: data }));
        }
      }).catch(() => {
        // Keep the bundled content for resources that are unavailable.
      });
    }
    return () => controller.abort();
  }, [requestedEndpoints]);

  return useMemo(() => {
    const liveExperience = mapExperience(resources.experience);
    return {
      profile: mapProfile(resources.profile),
      projects: mapProjects(resources.projects),
      skills: mapSkills(resources.skill, resources.category),
      experience: liveExperience.length ? liveExperience : experience,
      education: mapEducation(resources.education),
      resume: mapResume(resources.uploads),
    };
  }, [resources]);
}
