export default function SectionHeading({
  eyebrowIcon: Icon,
  eyebrow,
  title,
  accent,
  subtitle,
  headingId,
}) {
  return (
    <div className="section-header">
      <span className="section-eyebrow">
        {Icon && <Icon size={14} aria-hidden="true" />}
        <span>{eyebrow}</span>
      </span>
      <h2 id={headingId} className="section-title">
        {title}{' '}
        {accent && <span className="gradient-text">{accent}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
