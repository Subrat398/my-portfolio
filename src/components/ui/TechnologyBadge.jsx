export default function TechnologyBadge({ label, variant = 'default' }) {
  return (
    <span className={`tech-badge ${variant === 'subtle' ? 'tech-badge--subtle' : ''}`}>
      {label}
    </span>
  );
}
