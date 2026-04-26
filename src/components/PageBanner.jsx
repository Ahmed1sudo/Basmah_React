const PageBanner = ({ title, description, eyebrow }) => (
  <section className="page-banner section">
    <div className="page-banner-bg" aria-hidden="true" />
    <div className="container reveal page-banner-surface">
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </div>
  </section>
);

export default PageBanner;
