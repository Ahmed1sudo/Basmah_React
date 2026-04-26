import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Partners = () => {
  const { content } = useAppContext();
  const page = content.partners;
  const sponsors = content.home.sponsors;

  return (
    <>
      <section className="section partners-page-hero">
        <div className="container">
          <div className="partners-editorial-head">
            <div className="partners-page-intro reveal">
              <p className="section-eyebrow">{sponsors.eyebrow}</p>
              <h1>{page.title}</h1>
              <p>{page.description}</p>
            </div>

            <article className="partners-lead-statement reveal">
              <h2>{page.leadTitle}</h2>
              <p>{page.leadDescription}</p>
            </article>
          </div>

          <div className="partners-principles reveal" aria-label={page.leadTitle}>
            {page.pillars.map((item, index) => (
              <article key={item.title} className="partners-principle">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section partners-sponsor-section">
        <div className="container">
          <div className="partners-section-heading reveal">
            <div className="partners-section-copy">
              <p className="section-eyebrow">{sponsors.eyebrow}</p>
              <h2>{sponsors.title}</h2>
              <p>{sponsors.description}</p>
            </div>

            <article className="partners-cta-strip">
              <div>
                <h3>{page.ctaTitle}</h3>
                <p>{page.ctaText}</p>
              </div>
              <Link className="btn btn-primary" to={page.ctaPath}>
                {page.ctaLabel}
              </Link>
            </article>
          </div>

          <div className="partners-tier-list reveal">
            {sponsors.categories.map((category, index) => (
              <article
                key={category.title}
                className={`partners-tier-row${index === 0 ? ' partners-tier-row-featured' : ''}`}
              >
                <div className="partners-tier-meta">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{category.title}</h3>
                  <p>{category.note}</p>
                </div>

                <div className="partners-sponsor-list">
                  {category.partners.map((partner) => (
                    <div key={partner.name} className="partners-sponsor-entry">
                      <h4>{partner.name}</h4>
                      <p>{partner.role}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Partners;
