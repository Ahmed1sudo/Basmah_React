const SectionHeader = ({ eyebrow, title, description, centered = false }) => (
  <header className={`section-header ${centered ? 'centered' : ''}`}>
    {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
    <h2>{title}</h2>
    {description ? <p>{description}</p> : null}
    <span className="section-divider" aria-hidden="true" />
  </header>
);

export default SectionHeader;
