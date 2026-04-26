import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { routePaths } from '../data/content';
import fingerprintDark from '../assets/brand/fingerprint-dark.png';
import fingerprintWhite from '../assets/brand/fingerprint-white.png';
import SocialIcon from './SocialIcon';

const Footer = () => {
  const { content, theme } = useAppContext();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-branding-block footer-column">
          <div className="footer-brand-row">
            <img
              className="footer-brand-logo"
              src={theme === 'dark' ? fingerprintWhite : fingerprintDark}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <p className="footer-brand">{content.brand.name}</p>
          </div>
          <p className="footer-text">{content.brand.shortDescription}</p>
          <div className="footer-social-block">
            <h3>{content.footer.social}</h3>
            <div className="contact-social-inline">
              {content.social.links.map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.platform}
                >
                  <SocialIcon platform={item.platform} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-column footer-links-column">
          <h3>{content.footer.quickLinks}</h3>
          <ul className="footer-links">
            <li>
              <Link to={routePaths.home}>{content.nav.home}</Link>
            </li>
            <li>
              <Link to={routePaths.events}>{content.nav.events}</Link>
            </li>
            <li>
              <Link to={routePaths.tickets}>{content.nav.tickets}</Link>
            </li>
            <li>
              <Link to={routePaths.partners}>{content.nav.sponsors}</Link>
            </li>
            <li>
              <Link to={routePaths.media}>{content.nav.media}</Link>
            </li>
          </ul>
        </div>

        <div className="footer-column footer-contact-column">
          <h3>{content.footer.contact}</h3>
          <ul className="footer-links footer-contact-list">
            {content.contact.channels.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          {new Date().getFullYear()} {content.brand.name}. {content.footer.rights}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
