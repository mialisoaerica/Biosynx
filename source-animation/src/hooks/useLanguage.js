import { useEffect, useState } from 'react';
import { siteContent } from '../content/siteContent.js';

const STORAGE_KEY = 'biosynx-language';

function getInitialLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'fr';
  } catch {
    return 'fr';
  }
}

export function useLanguage() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const content = siteContent[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.pageTitle;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Language switching remains available when storage is disabled.
    }
  }, [content.pageTitle, language]);

  const toggleLanguage = () => setLanguage((current) => current === 'fr' ? 'en' : 'fr');
  return { language, content, toggleLanguage };
}
