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

export const servicePaths = serviceLinks.map(({ slug }) => `/${slug}`)

// Built-in articles, for the server-side blog pages and sitemap (public/api/page.php, sitemap.php)
export const posts = defaultContent.posts.map(normalizePost)

const page = (url) => (
    <StrictMode>
      <I18nProvider>
        <StaticRouter location={url}>
          <AppContent />
        </StaticRouter>
      </I18nProvider>
    </StrictMode>
)

export function render(url) {
  return renderToString(page(url))
}

// Same for pages in their own bundle (React.lazy): waits until everything is loaded
export async function renderPage(url) {
  takeRecordedMeta()
  const { prelude } = await prerender(page(url), { progressiveChunkSize: Infinity })
  const html = await new Response(prelude).text()
  return { html, meta: takeRecordedMeta() }
}
