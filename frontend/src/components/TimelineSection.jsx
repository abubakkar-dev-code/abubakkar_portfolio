export default function TimelineSection({ id, title, entries, nested = false }) {
  const Container = nested ? 'div' : 'section';
  const Heading = nested ? 'h3' : 'h2';
  const EntryHeading = nested ? 'h4' : 'h3';

  return (
    <Container className={nested ? 'learning-block' : 'section surface experience'} id={id} aria-labelledby={`${id}-title`}>
      <div className={nested ? undefined : 'shell experience-layout'}>
        <div className={nested ? undefined : 'section-heading'} data-reveal={nested ? undefined : ''}>
          <Heading id={`${id}-title`}>{title}</Heading>
        </div>
        <div className="timeline-wrap">
          {!nested && <span className="timeline-progress" aria-hidden="true" />}
          <ol className="timeline">
            {entries.map(({ id: entryId, dates, title: entryTitle, organization, details, technologies }) => (
              <li key={entryId || entryTitle}>
                {!nested && <span className="timeline-marker" aria-hidden="true" />}
                {dates && <p className="dates">{dates}</p>}
                <div className="timeline-copy">
                  <EntryHeading>{entryTitle}</EntryHeading>
                  {organization && <p className="organization">{organization}</p>}
                  {details && <p className="timeline-details">{details}</p>}
                  {technologies?.length > 0 && (
                    <ul className="tags">{technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Container>
  );
}
