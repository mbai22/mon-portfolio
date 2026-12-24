// Build-time render of a page to HTML (used by scripts/prerender.mjs).
// The browser then hydrates this markup instead of starting from an empty page,
// so the hero text and portrait show before the JavaScript has run.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { AppContent } from './App.jsx'
import { I18nProvider } from './contexts/I18nContext.jsx'
import { defaultContent } from './content/defaults'
import { normalizePost } from './data/posts'
import { serviceLinks } from './data/serviceLinks'
import { alternatesOf, basenameOf, localizedPath, LOCALES, OG_LOCALES } from './i18n/routes'
import { takeRecordedMeta } from './hooks/usePageMeta'

// What the website assistant knows by default (public/api/chat.php)
export const knowledge = {
  services: defaultContent.services,
  faq: defaultContent.faq,
  estimator: defaultContent.estimator,
  booking: defaultContent.booking,
  projects: defaultContent.projects.map(({ title, client, type, description, stack }) => ({ title, client, type, description, stack })),
  testimonials: defaultContent.testimonials.map(({ name, role, content }) => ({ name, role, content })),
}

export const routes = { LOCALES, OG_LOCALES, alternatesOf, localizedPath }
export const servicePaths = serviceLinks.map(({ slug }) => `/${slug}`)

// Built-in articles, for the server-side blog pages and sitemap (public/api/page.php, sitemap.php)
export const posts = defaultContent.posts.map(normalizePost)

const page = (url, locale) => (
    <StrictMode>
      <I18nProvider locale={locale}>
        <StaticRouter location={localizedPath(url, locale)} basename={basenameOf(locale)}>
          <AppContent />
        </StaticRouter>
      </I18nProvider>
    </StrictMode>
)

// `url` has no language prefix
export function render(url, locale = 'fr') {
  takeRecordedMeta()
  const html = renderToString(page(url, locale))
  return { html, meta: takeRecordedMeta() }
}

// Same for pages in their own bundle (React.lazy): waits until everything is loaded
export async function renderPage(url, locale = 'fr') {
  takeRecordedMeta()
  const { prelude } = await prerender(page(url, locale), { progressiveChunkSize: Infinity })
  const html = await new Response(prelude).text()
  return { html, meta: takeRecordedMeta() }
}
