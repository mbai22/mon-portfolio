// Language the visitor chose with the switch (kept in this browser only)
import { LOCALES } from './routes';

const STORAGE_KEY = 'wd-lang';

export function savedLocale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LOCALES.includes(saved) ? saved : null;
  } catch { return null; }
}

export function saveLocale(locale) {
  try { localStorage.setItem(STORAGE_KEY, locale); } catch { /* storage blocked */ }
}

export function browserLocale() {
  const lang = (navigator.language || '').slice(0, 2);
  return LOCALES.includes(lang) ? lang : null;
}
