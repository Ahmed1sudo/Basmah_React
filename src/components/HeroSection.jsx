import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import SocialIcon from './SocialIcon';

const HeroSection = ({ hero }) => {
  const { content } = useAppContext();
  const videoRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const resolveVideoSources = () => {
    if (!hero.video) {
      return [];
    }

    if (typeof hero.video === 'string') {
      return [{ src: hero.video }];
    }

    if (Array.isArray(hero.video.sources)) {
      return hero.video.sources.filter((item) => typeof item?.src === 'string' && item.src.trim().length > 0);
    }

    if (typeof hero.video.src === 'string' && hero.video.src.trim().length > 0) {
      return [{ src: hero.video.src, type: hero.video.type }];
    }

    return [];
  };

  const videoSources = resolveVideoSources();
  const hasVideo = videoSources.length > 0;
  const socialRailLinks = content.social?.links?.slice(0, 4) ?? [];

  const handleMediaToggle = () => {
    const media = videoRef.current;

    if (!media) {
      return;
    }

    if (media.paused) {
      media.play().catch(() => {});
      setIsPaused(false);
      return;
    }

    media.pause();
    setIsPaused(true);
  };

  const playPauseLabel = content.direction === 'rtl'
    ? isPaused
      ? 'تشغيل الخلفية'
      : 'إيقاف الخلفية'
    : isPaused
      ? 'Play background'
      : 'Pause background';

  return (
    <section className="hero section">
      <div className="container hero-shell">
        <div className="hero-media reveal">
          {hasVideo ? (
            <video
              ref={videoRef}
              className="hero-media-video"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={hero.image}
            >
              {videoSources.map((source) => (
                <source key={source.src} src={source.src} type={source.type || undefined} />
              ))}
            </video>
          ) : (
            <img className="hero-media-image" src={hero.image} alt={hero.title} loading="eager" />
          )}

          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-soft-glow" aria-hidden="true" />

          {hasVideo ? (
            <button type="button" className="hero-media-toggle" onClick={handleMediaToggle} aria-label={playPauseLabel}>
              {isPaused ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.2 5.5 18.5 12 8.2 18.5V5.5Z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.2 5.4h3.2v13.2H7.2V5.4Zm6.4 0h3.2v13.2h-3.2V5.4Z" />
                </svg>
              )}
            </button>
          ) : null}

          <div className="hero-content">
            <p className="hero-eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="hero-description">{hero.description}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to={hero.primaryCta.path}>
                {hero.primaryCta.label}
              </Link>
              {hero.secondaryCta ? (
                <Link className="btn btn-secondary" to={hero.secondaryCta.path}>
                  {hero.secondaryCta.label}
                </Link>
              ) : null}
            </div>

            {socialRailLinks.length ? (
              <div className="hero-social-rail" aria-label={content.footer.social}>
                {socialRailLinks.map((item) => (
                  <a key={item.platform} href={item.url} target="_blank" rel="noreferrer" aria-label={item.platform}>
                    <SocialIcon platform={item.platform} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
