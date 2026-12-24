import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useI18n } from '../i18n/context';
import { browserLocale, savedLocale, saveLocale } from '../i18n/preference';
import { localizedPath } from '../i18n/routes';

const TEXTS = {
  fr: { text: 'Ce site existe en français', close: 'Fermer' },
  en: { text: 'View this site in English', close: 'Close' },
  ar: { text: 'تصفّح الموقع بالعربية', close: 'إغلاق' },
};

// Offers the browser's language, as a link: redirecting would hide pages from search engines
export default function LanguageHint() {
  const { locale } = useI18n();
  const { pathname } = useLocation();
  const [lang, setLang] = useState(null);

  useEffect(() => {
    const id = setTimeout(() => {
      const wanted = browserLocale();
      if (wanted && wanted !== locale && !savedLocale()) setLang(wanted);
    }, 1500);
    return () => clearTimeout(id);
  }, [locale]);

  if (!lang) return null;
  return (
    <div className="lang-hint" lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <a href={localizedPath(pathname, lang)} onClick={() => saveLocale(lang)}>{TEXTS[lang].text}</a>
      <button type="button" aria-label={TEXTS[lang].close} onClick={() => { saveLocale(locale); setLang(null); }}><X size={16} /></button>
    </div>
  );
}
