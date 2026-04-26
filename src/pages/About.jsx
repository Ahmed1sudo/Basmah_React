import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import SectionHeader from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';
import { routePaths } from '../data/content';

const About = () => {
  const { content } = useAppContext();
  const about = content.about;

  return (
    <>
      <PageBanner title={about.title} description={about.description} className="page-banner-about" />

      <section className="section about-overview">
        <div className="container">
          <SectionHeader title={about.title} description={about.description} />
          <div className="mini-card-grid">
            {about.pillars.map((item) => (
              <article key={item.title} className="mini-card reveal">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader title={about.timelineTitle} />
          <div className="timeline-list">
            {about.timeline.map((item) => (
              <article key={item.phase} className="timeline-item reveal">
                <h3>{item.phase}</h3>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
          <div className="section-cta">
            <Link className="btn btn-primary" to={routePaths.allBasmahs}>
              {content.actions.allBasmahs}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
