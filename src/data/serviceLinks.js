// Pages de services et leur adresse dans chaque langue (/xxx, /en/xxx, /ar/xxx).
// Le contenu est dans servicePages.js (français), servicePages.en.js et servicePages.ar.js.
// Une adresse ajoutée ou changée ici doit aussi l'être dans public/.htaccess
// et public/api/page.php (liens au bas des articles). Le plan du site suit tout seul.
// `key` : libellé du lien dans src/i18n (servicePages.<key>)
export const serviceLinks = [
  { key: 'site', slug: 'creation-site-internet-ndjamena', intlSlug: 'web-design-ndjamena-chad' },
  { key: 'app', slug: 'application-mobile-tchad', intlSlug: 'mobile-app-development-chad' },
  { key: 'design', slug: 'logo-design-graphique-ndjamena', intlSlug: 'graphic-design-ndjamena-chad' },
  { key: 'video', slug: 'montage-video-ndjamena', intlSlug: 'video-editing-ndjamena-chad' },
];

// Address inside the current language (the router adds /en or /ar)
export const servicePath = (service, locale) => `/${locale === 'fr' ? service.slug : service.intlSlug}`;
