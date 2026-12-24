import { useEffect, useMemo } from 'react';
import { I18nContext, makeT } from '../i18n/context';

// `locale` comes from the address (see src/i18n/routes.js and src/main.jsx)
export function I18nProvider({ locale = 'fr', children }) {
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const value = useMemo(() => ({ locale, t: makeT(locale), dir }), [locale, dir]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
