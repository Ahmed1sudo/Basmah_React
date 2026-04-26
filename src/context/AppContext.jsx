import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { contentByLanguage } from '../data/content';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  language: 'basmah-language',
  theme: 'basmah-theme',
};

const getInitialLanguage = () => {
  if (typeof window === 'undefined') {
    return 'ar';
  }

  const stored = window.localStorage.getItem(STORAGE_KEYS.language);
  if (stored === 'en' || stored === 'ar') {
    return stored;
  }

  return window.navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
};

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const stored = window.localStorage.getItem(STORAGE_KEYS.theme);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [theme, setTheme] = useState(getInitialTheme);

  const content = contentByLanguage[language];

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.language, language);
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = content.direction;
  }, [content.direction, language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar')),
      theme,
      setTheme,
      toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
      content,
    }),
    [language, theme, content],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider.');
  }

  return context;
};
