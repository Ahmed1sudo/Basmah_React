import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { routePaths } from '../data/content';

const Basmah2 = () => {
  const { content } = useAppContext();
  const page = content.basmah2;

  return (
    <div className="page-basmah2">
      <section className="section basmah2-manifesto-section">
        <div className="container basmah2-manifesto reveal">
          <div className="basmah2-manifesto-intro">
            <p className="section-eyebrow">{page.subtitle}</p>
            <h1>{page.title}</h1>
            <p>{page.description}</p>
          </div>

          <div className="basmah2-manifesto-body">
            <dl className="basmah2-meta-rhythm" aria-label={page.subtitle}>
              {page.details.flatMap((item) => [
                <dt key={`${item.label}-label`}>{item.label}</dt>,
                <dd key={`${item.label}-value`}>{item.value}</dd>,
              ])}
            </dl>

            <div className="basmah2-program-flow">
              <p className="basmah2-flow-label">{content.actions.upcomingEdition}</p>
              <ol>
                {page.tracks.map((item, index) => (
                  <li key={item.title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-card reveal">
          <h2>{page.ctaTitle}</h2>
          <p>{page.ctaText}</p>
          <div className="section-cta">
            <Link className="btn btn-primary" to={routePaths.contact}>
              {content.actions.contactTeam}
            </Link>
            <Link className="btn btn-secondary" to={routePaths.events}>
              {content.actions.discoverEvents}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Basmah2;
