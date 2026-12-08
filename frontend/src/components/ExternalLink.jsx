export default function ExternalLink({ href, children, accessibleLabel, showArrow = true }) {
  return (
    <a href={href} aria-label={accessibleLabel} target="_blank" rel="noopener noreferrer">
      {children} {showArrow && <span aria-hidden="true">↗</span>}
    </a>
  );
}
