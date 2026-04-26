import { Link, NavLink } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { routePaths } from '../data/content';
import fingerprintDark from '../assets/brand/fingerprint-dark.png';
import fingerprintWhite from '../assets/brand/fingerprint-white.png';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';

const DROPDOWN_CLOSE_DELAY = 320;

const Navbar = () => {
  const { content, theme } = useAppContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const dropdownPinnedRef = useRef(false);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDropdown = () => {
    clearCloseTimer();
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (dropdownPinnedRef.current) {
      return;
    }
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, DROPDOWN_CLOSE_DELAY);
  };

  const toggleDropdown = () => {
    clearCloseTimer();
    if (dropdownOpen && !dropdownPinnedRef.current) {
      dropdownPinnedRef.current = true;
      setDropdownOpen(true);
      return;
    }

    const nextOpen = !dropdownOpen;
    dropdownPinnedRef.current = nextOpen;
    setDropdownOpen(nextOpen);
  };

  const closeMenus = () => {
    clearCloseTimer();
    setMenuOpen(false);
    dropdownPinnedRef.current = false;
    setDropdownOpen(false);
  };

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    if (!dropdownOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        dropdownPinnedRef.current = false;
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        dropdownPinnedRef.current = false;
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  const navItems = [
    { label: content.nav.home, path: routePaths.home },
    { label: content.nav.events, path: routePaths.events },
    { label: content.nav.tickets, path: routePaths.tickets },
    { label: content.nav.sponsors, path: routePaths.partners },
    { label: content.nav.media, path: routePaths.media },
    { label: content.nav.contact, path: routePaths.contact },
  ];

  const linkClassName = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" to={routePaths.home} onClick={closeMenus}>
          <img
            className="brand-mark"
            src={theme === 'dark' ? fingerprintWhite : fingerprintDark}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
          />
          <span className="brand-text">
            <strong>{content.brand.name}</strong>
            <small>{content.brand.subtitle}</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <ul>
            {navItems.slice(0, 1).map((item) => (
              <li key={item.path}>
                <NavLink
                  className={linkClassName}
                  to={item.path}
                  end={item.path === routePaths.home}
                  onClick={closeMenus}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}

            <li
              ref={dropdownRef}
              className="nav-dropdown"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                className={`nav-link dropdown-trigger ${dropdownOpen ? 'open' : ''}`}
                onClick={toggleDropdown}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
              >
                <span>{content.nav.allBasmahs}</span>
                <span className="dropdown-caret" aria-hidden="true" />
              </button>

              <span className="dropdown-hover-bridge" aria-hidden="true" />

              <div
                className={`dropdown-menu ${dropdownOpen ? 'open' : ''}`}
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
                role="menu"
              >
                <NavLink className={linkClassName} to={routePaths.allBasmahs} onClick={closeMenus}>
                  {content.nav.allBasmahs}
                </NavLink>
                <NavLink className={linkClassName} to={routePaths.basmah1} onClick={closeMenus}>
                  {content.nav.basmah1}
                </NavLink>
                <NavLink className={linkClassName} to={routePaths.basmah2} onClick={closeMenus}>
                  {content.nav.basmah2}
                </NavLink>
              </div>
            </li>

            {navItems.slice(1).map((item) => (
              <li key={item.path}>
                <NavLink className={linkClassName} to={item.path} onClick={closeMenus}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-utilities">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? content.nav.closeMenu : content.nav.openMenu}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="container mobile-menu-inner">
          {navItems.slice(0, 1).map((item) => (
            <NavLink
              key={item.path}
              className={linkClassName}
              to={item.path}
              end={item.path === routePaths.home}
              onClick={closeMenus}
            >
              {item.label}
            </NavLink>
          ))}

          <div className={`mobile-basmahs ${dropdownOpen ? 'open' : ''}`}>
            <button
              type="button"
              className={`mobile-dropdown-toggle ${dropdownOpen ? 'open' : ''}`}
              onClick={toggleDropdown}
              aria-expanded={dropdownOpen}
            >
              <span>{content.nav.allBasmahs}</span>
              <span className="dropdown-caret" aria-hidden="true" />
            </button>

            <div className="mobile-dropdown-panel">
              <NavLink className={linkClassName} to={routePaths.allBasmahs} onClick={closeMenus}>
                {content.nav.allBasmahs}
              </NavLink>
              <NavLink className={linkClassName} to={routePaths.basmah1} onClick={closeMenus}>
                {content.nav.basmah1}
              </NavLink>
              <NavLink className={linkClassName} to={routePaths.basmah2} onClick={closeMenus}>
                {content.nav.basmah2}
              </NavLink>
            </div>
          </div>

          {navItems.slice(1).map((item) => (
            <NavLink key={item.path} className={linkClassName} to={item.path} onClick={closeMenus}>
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
