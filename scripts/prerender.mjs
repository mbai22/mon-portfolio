// Runs after `vite build`: writes the HTML that visitors and search engines receive.
//   dist/index.html      home page, prerendered (served for "/")
//   dist/pages/*.html    /portfolio, /devis, /rendez-vous, /audit and the service pages: own title, meta and content
//   dist/pages/en.html, ar.html and en/*.html, ar/*.html: the same pages in English and Arabic
//   dist/app.html        empty shell, not indexed: /admin, private pages, 404. Also the
//                        template of the blog pages (public/api/page.php)
// See public/.htaccess for the routing.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const shell = readFileSync(path.join(dist, 'index.html'), 'utf8');
const marker = '<div id="root"></div>';
if (!shell.includes(marker)) throw new Error('prerender: <div id="root"></div> not found in dist/index.html');

const { render, renderPage, knowledge, posts, servicePaths, routes } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { LOCALES, OG_LOCALES, alternatesOf, localizedPath } = routes;
const { html } = render('/');

// Built-in content the website assistant answers from (api/chat.php; private, see api/.htaccess)
writeFileSync(path.join(dist, 'api', '_knowledge.json'), JSON.stringify(knowledge));
if (!html.includes('<main')) throw new Error('prerender: home page rendered without <main>');

// Built-in articles, used by api/page.php and api/sitemap.php until the blog is edited in /admin
writeFileSync(path.join(dist, 'api', '_posts.json'), JSON.stringify(posts));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const replaceOnce = (source, pattern, value) => {
  if (!pattern.test(source)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return source.replace(pattern, () => value);
};
// The no-JavaScript message duplicates the content (and the h1) of a prerendered page
const withoutNotice = (source) => replaceOnce(source, /<noscript>\s*<h1>[\s\S]*?<\/noscript>/, '');

function withMeta(source, { title, description, path: route, locale, jsonLd }) {
  const alternates = alternatesOf(route);
  const url = alternates.find((a) => a.lang === locale).href;
  let out = replaceOnce(source, /<html lang="fr">/, `<html lang="${locale}"${locale === 'ar' ? ' dir="rtl"' : ''}>`);
  out = replaceOnce(out, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  out = replaceOnce(out, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />\n    ${
    alternates.map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`).join('\n    ')}`);
  const metas = { 'name="description"': description, 'property="og:url"': url, 'property="og:locale"': OG_LOCALES[locale], 'property="og:title"': title,
    'property="og:description"': description, 'name="twitter:title"': title, 'name="twitter:description"': description };
  for (const [attr, value] of Object.entries(metas)) {
    out = replaceOnce(out, new RegExp(`<meta ${attr}[^>]*>`), `<meta ${attr} content="${esc(value)}" />`);
  }
  // The hero portrait is only on the home page
  if (route !== '/') out = replaceOnce(out, /<link rel="preload" as="image"[^>]*>/, '');
  if (jsonLd) {
    out = out.replace('</head>', () => `<script type="application/ld+json" data-page-meta>${jsonLd.replace(/</g, '\\u003c')}</script>\n  </head>`);
  }
  return out;
}

// `hydrate`: same bundle as the home page, React reuses the HTML; the others are replaced (src/main.jsx)
const PAGES = [
  { route: '/portfolio', hydrate: true },
  { route: '/devis' },
  { route: '/rendez-vous' },
  { route: '/audit' },
  ...servicePaths.map((route) => ({ route })),
];
for (const locale of LOCALES) mkdirSync(path.join(dist, 'pages', locale === 'fr' ? '' : locale), { recursive: true });
for (const locale of LOCALES) for (const { route, hydrate } of PAGES) {
  const { html: body, meta } = await renderPage(route, locale);
  if (meta?.path !== route || meta.locale !== locale || !body.includes('<h1')) throw new Error(`prerender: ${locale} ${route} rendered without its meta or h1`);
  const out = withMeta(withoutNotice(shell), meta)
    .replace(marker, () => `<div id="root"${hydrate ? '' : ' data-static'}>${body}</div>`);
  writeFileSync(path.join(dist, 'pages', `${localizedPath(route, locale).slice(1)}.html`), out);
}

let app = replaceOnce(shell, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');
app = replaceOnce(app, /<link rel="canonical"[^>]*>/, '');
app = replaceOnce(app, /<link rel="preload" as="image"[^>]*>/, '');
writeFileSync(path.join(dist, 'app.html'), app);
for (const locale of LOCALES) {
  const home = render('/', locale);
  if (home.meta?.locale !== locale) throw new Error(`prerender: ${locale} home page rendered without its meta`);
  const file = locale === 'fr' ? 'index.html' : `pages/${locale}.html`;
  writeFileSync(path.join(dist, file), withMeta(withoutNotice(shell), home.meta).replace(marker, () => `<div id="root">${home.html}</div>`));
}

// Every page with its versions in the other languages (public/api/sitemap.php)
writeFileSync(path.join(dist, 'api', '_pages.json'), JSON.stringify(['/', ...PAGES.map((p) => p.route)].map(alternatesOf)));

rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: home page written to dist/index.html (${Math.round(html.length / 1024)} KB of HTML), ${PAGES.length} other pages in dist/pages, in ${LOCALES.length} languages`);
