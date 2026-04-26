import { useAppContext } from '../context/AppContext';

const SunIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 4.25V2.75" />
    <path d="M12 21.25v-1.5" />
    <path d="M17.48 6.52l1.06-1.06" />
    <path d="M5.46 18.54l1.06-1.06" />
    <path d="M19.75 12h1.5" />
    <path d="M2.75 12h1.5" />
    <path d="M17.48 17.48l1.06 1.06" />
    <path d="M5.46 5.46l1.06 1.06" />
    <circle cx="12" cy="12" r="3.65" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M20.1 14.1A7.35 7.35 0 0 1 9.9 3.9 8.25 8.25 0 1 0 20.1 14.1Z" />
  </svg>
);

const ThemeToggle = () => {
  const { theme, setTheme, content } = useAppContext();

  const isDark = theme === 'dark';

  return (
    <div className="theme-toggle" role="group" aria-label={content.theme.label}>
      <button
        type="button"
        className={`theme-toggle-option ${!isDark ? 'active' : ''}`}
        onClick={() => setTheme('light')}
        aria-label={content.theme.switchToLight}
        aria-pressed={!isDark}
      >
        <SunIcon />
      </button>
      <button
        type="button"
        className={`theme-toggle-option ${isDark ? 'active' : ''}`}
        onClick={() => setTheme('dark')}
        aria-label={content.theme.switchToDark}
        aria-pressed={isDark}
      >
        <MoonIcon />
      </button>
    </div>
  );
};

export default ThemeToggle;
