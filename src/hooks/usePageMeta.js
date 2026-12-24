import { useEffect } from 'react';
import { useI18n } from '../i18n/context';
import { alternatesOf, localizedPath, OG_LOCALES, SITE_URL } from '../i18n/routes';

export { SITE_URL };

// Build-time prerender only: the meta of the page being rendered, read by src/entry-server.jsx
let recorded = null;
const recordMeta = (meta) => { if (import.meta.env.SSR) recorded = meta; };
export const takeRecordedMeta = () => {
  const meta = recorded;
  recorded = null;
  return meta;
};

// Defaults mirror the static tags in index.html (home page).
const DEFAULTS = {
  title: "Développeur web, graphiste et monteur vidéo à N'Djamena | Willy Dev",
  description: "Willy Dev crée vos applications web et mobiles, sites internet, logos et identités visuelles, et réalise vos montages vidéo à N'Djamena, Tchad. Devis gratuit.",
  image: `${SITE_URL}/assets/img/about_willy.jpeg`,
  type: 'website',
};

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setAlternates(alternates) {
  document.head.querySelectorAll('link[hreflang]').forEach((el) => el.remove());
  for (const { lang, href } of alternates) {
    const el = document.createElement('link');
    el.rel = 'alternate';
    el.hreflang = lang;
    el.href = href;
    document.head.appendChild(el);
  }
}

// `path` has no language prefix. `frenchOnly`: the page has no version in another language
// (articles), its /en and /ar addresses point search engines to the French one.
// Updates title, description, canonical, Open Graph / Twitter tags and an optional
// JSON-LD block for the current page. Every value falls back to the home page.
export function usePageMeta({ title, description, path = '/', image, type, jsonLd, noindex = false, frenchOnly = false } = {}) {
  const { locale } = useI18n();
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : null;
  recordMeta({ title: title ?? DEFAULTS.title, description: description ?? DEFAULTS.description, path, locale, jsonLd: jsonLdString });

  useEffect(() => {
    const url = SITE_URL + localizedPath(path, frenchOnly ? 'fr' : locale);
    const pageTitle = title ?? DEFAULTS.title;
    const pageDescription = description ?? DEFAULTS.description;
    const pageImage = image ?? DEFAULTS.image;

    document.title = pageTitle;
    setCanonical(url);
    setAlternates(frenchOnly || noindex ? [] : alternatesOf(path));
    setMeta('property', 'og:locale', OG_LOCALES[frenchOnly ? 'fr' : locale]);
    setMeta('name', 'description', pageDescription);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setMeta('property', 'og:type', type ?? DEFAULTS.type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDescription);
    setMeta('property', 'og:image', pageImage);
    setMeta('name', 'twitter:title', pageTitle);
    setMeta('name', 'twitter:description', pageDescription);
    setMeta('name', 'twitter:image', pageImage);

    // The home portrait size and alt text in index.html don't apply to other images
    if (image) {
      ['og:image:width', 'og:image:height', 'og:image:alt'].forEach((key) =>
        document.head.querySelector(`meta[property="${key}"]`)?.remove());
    }

    // Replaces the block already in the HTML sent by the server, if any
    document.head.querySelectorAll('script[data-page-meta]').forEach((el) => el.remove());
    let script;
    if (jsonLdString) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.pageMeta = '';
      script.textContent = jsonLdString;
      document.head.appendChild(script);
    }
    return () => script?.remove();
  }, [title, description, path, image, type, jsonLdString, noindex, frenchOnly, locale]);
}
