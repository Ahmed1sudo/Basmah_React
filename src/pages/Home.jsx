import { useRef } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import HeroSection from '../components/HeroSection';
import SectionHeader from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';
import { routePaths } from '../data/content';

const Home = () => {
  const { content } = useAppContext();
  const home = content.home;
  const leadership = home.leadership;
  const sponsorTrackRef = useRef(null);
  const isRtlLanguage = content.direction === 'rtl';
  const sponsorsTitle = isRtlLanguage ? 'شركاء يوسّعون الأثر' : 'Partners Expanding Impact';
  const sponsorSlides = home.sponsors.categories.flatMap((category) =>
    category.partners.map((partner) => ({
      ...partner,
      tier: category.title,
    })),
  );

  const getCurrentSlideIndex = (track, cards, isRtl) => {
    const trackRect = track.getBoundingClientRect();
    const edge = isRtl ? trackRect.right : trackRect.left;

    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const cardEdge = isRtl ? rect.right : rect.left;
      const distance = Math.abs(cardEdge - edge);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  };

  const scrollSponsors = (direction) => {
    const track = sponsorTrackRef.current;
    if (!track) {
      return;
    }

    const cards = Array.from(track.querySelectorAll('.sponsor-slide-card'));
    if (!cards.length) {
      return;
    }

    const documentDirection = document.documentElement.dir || content.direction || 'ltr';
    const isRtl = documentDirection === 'rtl';
    const currentIndex = getCurrentSlideIndex(track, cards, isRtl);
    const deltaIndex = direction === 'next'
      ? (isRtl ? -1 : 1)
      : (isRtl ? 1 : -1);
    const nextIndex = currentIndex + deltaIndex;
    const targetIndex = Math.min(Math.max(nextIndex, 0), cards.length - 1);

    if (targetIndex === currentIndex) {
      return;
    }

    cards[targetIndex].scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'start',
    });
  };

  return (
    <>
      <HeroSection hero={home.hero} />

      <section className="section section-story" id="story">
        <div className="container story-grid">
          <article className="story-main reveal">
            <p className="section-eyebrow">{home.summitIntro.eyebrow}</p>
            <h2>{home.summitIntro.title}</h2>
            <p>{home.summitIntro.description}</p>
            <p>{home.summitIntro.secondaryDescription}</p>
            <Link className="text-link" to={home.summitIntro.cta.path}>
              <span>{home.summitIntro.cta.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </article>

          <aside className="why-panel reveal">
            <h3>{home.whyNow.title}</h3>
            <div className="why-list why-list-rich">
              {home.whyNow.items.map((item) => (
                <article key={item.title} className="why-item why-item-rich">
                  <span className="why-item-cue">{item.cue}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-leadership" id="about-us">
        <div className="container">
          <article className="leadership-message reveal">
            <header className="leadership-header">
              <p className="section-eyebrow">{leadership.subtitle}</p>
              <h2>{leadership.title}</h2>
            </header>

            <div className="leadership-portrait-wrap">
              {leadership.image ? (
                <img
                  className="leadership-portrait"
                  src={leadership.image}
                  alt={leadership.name}
                  loading="lazy"
                />
              ) : (
                <div
                  className="leadership-portrait leadership-portrait-placeholder"
                  role="img"
                  aria-label={leadership.name}
                >
                  <span>{leadership.initials}</span>
                </div>
              )}
            </div>

            <div className="leadership-person">
              <h3>{leadership.name}</h3>
              <p>{leadership.role}</p>
            </div>

            <div className="leadership-copy">
              {leadership.message.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section section-highlights">
        <div className="container">
          <SectionHeader
            eyebrow={home.impact.eyebrow}
            title={home.impact.title}
            description={home.impact.description}
            centered
          />

          <div className="stats-shell reveal">
            <div className="stats-grid">
              {home.impact.stats.map((item) => (
                <article key={item.label} className="stat-card reveal">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt section-initiatives" id="initiatives">
        <div className="container">
          <SectionHeader
            eyebrow={home.initiatives.eyebrow}
            title={home.initiatives.title}
            description={home.initiatives.description}
          />

          <div className="card-grid-three">
            {home.initiatives.cards.map((item) => (
              <EventCard
                key={item.title}
                title={item.title}
                description={item.description}
                image={item.image}
                path={item.path}
                ctaLabel={item.ctaLabel}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-speakers" id="featured-speakers">
        <div className="container">
          <SectionHeader
            eyebrow={home.featuredSpeakers.eyebrow}
            title={home.featuredSpeakers.title}
            description={home.featuredSpeakers.description}
          />

          <div className="speaker-grid">
            {home.featuredSpeakers.items.map((speaker) => (
              <article key={speaker.name} className="speaker-profile reveal">
                <div className="speaker-image-wrap">
                  <img src={speaker.image} alt={speaker.name} loading="lazy" className="speaker-image" />
                </div>
                <div className="speaker-content">
                  <h3>{speaker.name}</h3>
                  <p className="speaker-role">{speaker.role}</p>
                  <p>{speaker.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-basmahs">
        <div className="container">
          <SectionHeader
            eyebrow={content.nav.allBasmahs}
            title={home.basmahSection.title}
            description={home.basmahSection.description}
          />
          <div className="card-grid-two">
            {home.basmahSection.items.map((item) => (
              <EventCard
                key={item.title}
                title={item.title}
                description={item.summary}
                image={item.image}
                tag={`${item.status} • ${item.date}`}
                path={item.path}
                ctaLabel={content.actions.seeDetails}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sponsors" id="sponsors">
        <div className="container">
          <SectionHeader
            eyebrow={home.sponsors.eyebrow}
            title={sponsorsTitle}
            description={home.sponsors.description}
          />

          <div className="sponsor-slider-shell reveal">
            <button
              type="button"
              className="sponsor-slider-nav sponsor-slider-nav-prev"
              onClick={() => scrollSponsors('prev')}
              aria-label={content.direction === 'rtl' ? 'السابق' : 'Previous'}
            >
              <span aria-hidden="true">{isRtlLanguage ? '›' : '‹'}</span>
            </button>

            <div className="sponsor-slider-track" ref={sponsorTrackRef}>
              {sponsorSlides.map((partner) => (
                <article key={`${partner.tier}-${partner.name}`} className="sponsor-slide-card">
                  <p className="sponsor-slide-tier">{partner.tier}</p>
                  <h3>{partner.name}</h3>
                  <p>{partner.role}</p>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="sponsor-slider-nav sponsor-slider-nav-next"
              onClick={() => scrollSponsors('next')}
              aria-label={content.direction === 'rtl' ? 'التالي' : 'Next'}
            >
              <span aria-hidden="true">{isRtlLanguage ? '‹' : '›'}</span>
            </button>
          </div>

          <div className="section-cta sponsors-cta">
            <Link className="btn btn-secondary" to={home.sponsors.cta.path}>
              {home.sponsors.cta.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <article className="cta-card reveal">
            <SectionHeader title={home.finalCta.title} description={home.finalCta.description} />
            <div className="section-cta">
              <Link className="btn btn-primary" to={routePaths.contact}>
                {content.actions.joinUs}
              </Link>
              <Link className="btn btn-ghost" to={routePaths.allBasmahs}>
                {content.actions.allBasmahs}
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
};

export default Home;
