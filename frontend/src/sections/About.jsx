import { useEffect } from 'react';
import DeveloperImage from '../components/DeveloperImage.jsx';
import TimelineSection from '../components/TimelineSection.jsx';

export default function About({ profile, education, certifications }) {
  const hasEducation = education.length > 0;

  useEffect(() => {
    if (hasEducation && window.location.hash === '#education') {
      document.getElementById('education')?.scrollIntoView({ behavior: 'instant' });
    }
  }, [hasEducation]);

  return (
    <section className="section surface about" id="about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <figure className="about-visual" data-reveal>
          <div className="about-image"><DeveloperImage profile={profile} /></div>
          {profile.location && <figcaption>{profile.location}</figcaption>}
        </figure>
        <div className="about-copy">
          <div className="section-heading" data-reveal>
            <h2 id="about-title">About me</h2>
          </div>
          <div className="about-bio" data-reveal>
            {profile.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <div className="about-learning" data-reveal>
            <TimelineSection id="certifications" title="Certifications & learning" entries={certifications} nested />
            {hasEducation && <TimelineSection id="education" title="Education" entries={education} nested />}
          </div>
        </div>
      </div>
    </section>
  );
}
