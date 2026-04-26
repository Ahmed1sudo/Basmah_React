import { useAppContext } from '../context/AppContext';

const LanguageToggle = () => {
  const { toggleLanguage, content } = useAppContext();

  return (
    <button
      type="button"
      className="utility-toggle"
      onClick={toggleLanguage}
      aria-label={`Switch language to ${content.languageButton}`}
    >
      {content.languageButton}
    </button>
  );
};

export default LanguageToggle;
