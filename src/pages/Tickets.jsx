import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { routePaths } from '../data/content';

const Tickets = () => {
  const { content } = useAppContext();
  const page = content.tickets;

  return (
    <>
      <section className="section tickets-section">
        <div className="container">
          <div className="tickets-section-head reveal">
            <div className="tickets-section-copy">
              <p className="section-eyebrow">{page.title}</p>
              <h2>{page.title}</h2>
              <p>{page.description}</p>
            </div>
          </div>

          <div className="tickets-grid">
            {page.packages.map((item, index) => (
              <article key={item.title} className={`ticket-option-card reveal ${item.featured ? 'featured' : ''}`}>
                <div className="ticket-card-head">
                  <span className="ticket-card-number">{String(index + 1).padStart(2, '0')}</span>
                  <p className="ticket-tier-label">{item.title}</p>
                </div>

                <div className="ticket-card-body">
                  <h3>{item.subtitle}</h3>
                  <ul className="ticket-features">
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="ticket-card-action">
                  <Link className={`btn ${item.featured ? 'btn-primary' : 'btn-secondary'}`} to={routePaths.contact}>
                    {item.ctaLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <article className="tickets-support-card reveal">
            <div>
              <h3>{page.supportTitle}</h3>
              <p>{page.supportText}</p>
            </div>
            <Link className="btn btn-primary" to={page.supportCta.path}>
              {page.supportCta.label}
            </Link>
          </article>
        </div>
      </section>
    </>
  );
};

export default Tickets;
