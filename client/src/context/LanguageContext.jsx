import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('ks_lang');
    return saved === 'kn' ? 'kn' : 'en';
  });

  useEffect(() => {
    localStorage.setItem('ks_lang', lang);
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
  }, [lang]);

  const setLang = (nextLang) => {
    setLangState(nextLang === 'kn' ? 'kn' : 'en');
  };

  const value = useMemo(() => {
    const t = translations[lang];
    const pick = (bilingualObj) => {
      if (!bilingualObj) return '';
      if (typeof bilingualObj === 'string') return bilingualObj;
      return bilingualObj[lang] || bilingualObj.en || bilingualObj.kn || '';
    };
    const labelStatus = (status) => t.statuses[status] || status;
    const labelCategory = (group, key) => t.categories[group]?.[key] || key;

    return { lang, setLang, t, pick, labelStatus, labelCategory };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
