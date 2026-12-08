import ExternalLink from './ExternalLink.jsx';
import Icon from './Icon.jsx';

export default function SocialLinks({ links, compact = false }) {
  return (
    <ul className={compact ? 'social-links social-links--compact' : 'social-links'} aria-label="Social links">
      {links.map((url) => {
        const host = new URL(url).hostname.replace(/^www\./, '');
        const label = host === 'github.com' ? 'GitHub' : host === 'linkedin.com' ? 'LinkedIn' : host;
        const icon = host === 'github.com' ? 'github' : host === 'linkedin.com' ? 'linkedin' : 'social';

        return (
          <li key={url}>
            <ExternalLink href={url} accessibleLabel={label} showArrow={false}>
              <Icon name={icon} />
              {!compact && label}
            </ExternalLink>
          </li>
        );
      })}
    </ul>
  );
}
