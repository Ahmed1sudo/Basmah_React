import { useAppContext } from '../context/AppContext';

const Events = () => {
  const { content } = useAppContext();
  const page = content.events;
  const isRtl = content.direction === 'rtl';
  const heroImage = page.items[0]?.image;
  const heroTitle = page.items[0]?.title;
  const labels = {
    eyebrow: isRtl ? 'برنامج التجربة' : 'Experience Program',
    featured: isRtl ? 'مسارات منتقاة' : 'Curated Tracks',
    track: isRtl ? 'مسار' : 'Track',
    activities: isRtl ? 'أنشطة' : 'Activities',
    format: isRtl ? 'حوارات وورش وتجارب' : 'Talks, workshops, experiences',
  };

  return (
    <section className="events-page section">
      <div className="container">
        <div className="events-hero-shell reveal">
          <div className="events-hero-copy">
            <p className="section-eyebrow">{labels.eyebrow}</p>
            <h1>{page.title}</h1>
            <p>{page.description}</p>

            <div className="events-hero-meta" aria-label={page.title}>
              <span>
                <strong>{String(page.items.length).padStart(2, '0')}</strong>
                {labels.activities}
              </span>
              <span>
                <strong>{isRtl ? 'عملي' : 'Applied'}</strong>
                {labels.format}
              </span>
            </div>
          </div>

          {heroImage ? (
            <figure className="events-hero-visual">
              <img src={heroImage} alt={heroTitle} loading="eager" />
              <figcaption>
                <span>{labels.featured}</span>
                <strong>{heroTitle}</strong>
              </figcaption>
            </figure>
          ) : null}
        </div>

        <div className="events-showcase" aria-label={page.title}>
          {page.items.map((item, index) => (
            <article
              key={item.title}
              className={`events-activity-card reveal ${index === 0 ? 'is-featured' : ''}`}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="events-card-scrim" aria-hidden="true" />
              <div className="events-card-content">
                <span className="events-card-index">
                  {labels.track} {String(index + 1).padStart(2, '0')}
                </span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
