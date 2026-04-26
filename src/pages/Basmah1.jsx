import { useAppContext } from '../context/AppContext';

const Basmah1 = () => {
  const { content } = useAppContext();
  const page = content.basmah1;
  const recap = content.home.basmah1Recap;

  return (
    <div className="page-basmah1">
      <section className="section basmah1-legacy-section">
        <div className="container basmah1-legacy-layout">
          <header className="basmah1-legacy-copy reveal">
            <p className="section-eyebrow">{page.subtitle}</p>
            <h1>{page.title}</h1>
            <p>{page.description}</p>
          </header>

          <article className="basmah1-summary-panel reveal">
            <p className="basmah1-summary-kicker">{recap.eyebrow}</p>
            <h2>{recap.title}</h2>
            <p>{recap.description}</p>
          </article>
        </div>
      </section>

      <section className="section section-alt basmah1-proof-section">
        <div className="container basmah1-proof-layout">
          <div className="basmah1-highlights reveal">
            <p className="basmah1-section-label">{recap.listTitle}</p>
            <ol>
              {recap.highlights.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </div>

          <dl className="basmah1-metrics reveal">
            {page.metrics.map((item) => (
              <div key={item.label} className="basmah1-metric">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section basmah1-moments-section">
        <div className="container basmah1-moments-layout">
          <header className="basmah1-moments-header reveal">
            <p className="basmah1-section-label">{page.momentsEyebrow}</p>
            <h2>{page.momentsTitle}</h2>
            <p>{page.momentsDescription}</p>
          </header>

          <div className="basmah1-moments-list">
            {page.cards.map((item, index) => (
              <article key={item.title} className="basmah1-moment reveal">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Basmah1;
