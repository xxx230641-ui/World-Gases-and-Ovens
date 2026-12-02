import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Language } from '../types/catalog';
import { getCopy } from '../i18n/translations';

interface LanguageContextValue {
  lang: Language;
  dir: 'rtl' | 'ltr';
  t: ReturnType<typeof getCopy>;
  toggleLanguage: () => void;
  setLanguage: (next: Language) => void;
  pathFor: (subpath?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const lang: Language = location.pathname.startsWith('/en') ? 'en' : 'ar';
  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLanguage = (next: Language) => {
    const currentPath = location.pathname;
    let suffix = currentPath.replace(/^\/(ar|en)(?=\/|$)/, '');
    if (!suffix.startsWith('/')) {
      suffix = suffix ? `/${suffix}` : '';
    }
    const target = `/${next}${suffix === '/' ? '' : suffix}${location.search}`;
    navigate(target);
  };

  const toggleLanguage = () => {
    setLanguage(lang === 'ar' ? 'en' : 'ar');
  };

  const pathFor = (subpath = '') => {
    const clean = subpath.replace(/^\/+/, '');
    return clean ? `/${lang}/${clean}` : `/${lang}`;
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      t: getCopy(lang),
      toggleLanguage,
      setLanguage,
      pathFor,
    }),
    [lang, dir, location.pathname, location.search]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
