import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import en from '../i18n/locales/en';
import ko from '../i18n/locales/ko';

const LOCALES = { en, ko };
const STORAGE_KEY = 'tm_locale';

const LocaleContext = createContext(null);

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || 'en';
  });

  const setLocale = useCallback((lang) => {
    setLocaleState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }, []);

  const t = useCallback(
    (key, params) => {
      const keys = key.split('.');
      let value = LOCALES[locale];
      for (const k of keys) {
        if (value == null) break;
        value = value[k];
      }
      if (typeof value !== 'string') {
        // Fallback to English
        value = LOCALES.en;
        for (const k of keys) {
          if (value == null) break;
          value = value[k];
        }
      }
      if (typeof value !== 'string') return key;
      if (params) {
        return value.replace(/\{(\w+)\}/g, (_, k) => params[k] ?? `{${k}}`);
      }
      return value;
    },
    [locale]
  );

  const contextValue = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  );

  return (
    <LocaleContext.Provider value={contextValue}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within a LocaleProvider');
  return ctx;
}
