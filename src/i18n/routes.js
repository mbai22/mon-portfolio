// The address decides the language: / is French, /en English and /ar Arabic.
// The router's basename holds the prefix, so <Link to="/portfolio"> stays in the same language.
import { serviceLinks, servicePath } from '../data/serviceLinks';

export const SITE_URL = 'https://willydev.online';
export const LOCALES = ['fr', 'en', 'ar'];
export const OG_LOCALES = { fr: 'fr_FR', en: 'en_US', ar: 'ar_AR' };

export const localeFromPath = (pathname) => pathname.match(/^\/(en|ar)(?=\/|$)/)?.[1] ?? 'fr';
export const basenameOf = (locale) => (locale === 'fr' ? '/' : `/${locale}`);
export const stripLocale = (pathname) => pathname.replace(/^\/(en|ar)(?=\/|$)/, '').replace(/\/$/, '') || '/';

// Full path of a page in a language. `path` has no language prefix ('/', '/portfolio'...)
export function localizedPath(path, locale) {
  const clean = path.replace(/\/$/, '');
  const service = serviceLinks.find((s) => clean === `/${s.slug}` || clean === `/${s.intlSlug}`);
  const local = service ? servicePath(service, locale) : clean;
  return (locale === 'fr' ? local : `/${locale}${local}`) || '/';
}

// hreflang links: the same page in the other languages
export const alternatesOf = (path) => [
  ...LOCALES.map((lang) => ({ lang, href: SITE_URL + localizedPath(path, lang) })),
  { lang: 'x-default', href: SITE_URL + localizedPath(path, 'fr') },
];
