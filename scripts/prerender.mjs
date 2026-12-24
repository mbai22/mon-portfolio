// Runs after `vite build`: writes the HTML that visitors and search engines receive.
//   dist/index.html      home page, prerendered (served for "/")
//   dist/pages/*.html    /portfolio, /devis, /rendez-vous, /audit and the service pages: own title, meta and content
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

const { render, renderPage, knowledge, posts, servicePaths } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const html = render('/');

// Built-in content the website assistant answers from (api/chat.php; private, see api/.htaccess)
writeFileSync(path.join(dist, 'api', '_knowledge.json'), JSON.stringify(knowledge));
if (!html.includes('<main')) throw new Error('prerender: home page rendered without <main>');

// Built-in articles, used by api/page.php and api/sitemap.php until the blog is edited in /admin
writeFileSync(path.join(dist, 'api', '_posts.json'), JSON.stringify(posts));

const SITE_URL = 'https://willydev.online';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const replaceOnce = (source, pattern, value) => {
  if (!pattern.test(source)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return source.replace(pattern, () => value);
};
// The no-JavaScript message duplicates the content (and the h1) of a prerendered page
const withoutNotice = (source) => replaceOnce(source, /<noscript>\s*<h1>[\s\S]*?<\/noscript>/, '');

function withMeta(source, { title, description, path: route, jsonLd }) {
  const url = SITE_URL + route;
  let out = replaceOnce(source, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  out = replaceOnce(out, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  const metas = { 'name="description"': description, 'property="og:url"': url, 'property="og:title"': title,
    'property="og:description"': description, 'name="twitter:title"': title, 'name="twitter:description"': description };
  for (const [attr, value] of Object.entries(metas)) {
    out = replaceOnce(out, new RegExp(`<meta ${attr}[^>]*>`), `<meta ${attr} content="${esc(value)}" />`);
  }
  // The hero portrait is only on the home page
  out = replaceOnce(out, /<link rel="preload" as="image"[^>]*>/, '');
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
mkdirSync(path.join(dist, 'pages'), { recursive: true });
for (const { route, hydrate } of PAGES) {
  const { html: body, meta } = await renderPage(route);
  if (meta?.path !== route || !body.includes('<h1')) throw new Error(`prerender: ${route} rendered without its meta or h1`);
  const out = withMeta(withoutNotice(shell), meta)
    .replace(marker, () => `<div id="root"${hydrate ? '' : ' data-static'}>${body}</div>`);
  writeFileSync(path.join(dist, 'pages', `${route.slice(1)}.html`), out);
}

let app = replaceOnce(shell, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');
app = replaceOnce(app, /<link rel="canonical"[^>]*>/, '');
app = replaceOnce(app, /<link rel="preload" as="image"[^>]*>/, '');
writeFileSync(path.join(dist, 'app.html'), app);
writeFileSync(path.join(dist, 'index.html'), withoutNotice(shell).replace(marker, () => `<div id="root">${html}</div>`));
rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: home page written to dist/index.html (${Math.round(html.length / 1024)} KB of HTML), ${PAGES.length} other pages in dist/pages`);
