import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles.css'
import './css/navbar.css'
import './css/hero.css'
import './css/about.css'
import './css/skills.css'
import './css/services.css'
import './css/cards.css'
import './css/testimonials.css'
import './css/faq.css'
import './css/contact.css'
import './css/footer.css'
import './css/blog.css'
import './css/portfolio-page.css'
import './css/tools.css'
import './css/service-page.css'
import App from './App.jsx'
import { serviceLinks } from './data/serviceLinks'
import { I18nProvider } from './contexts/I18nContext.jsx'

// Register Service Worker for PWA (production only: it caches cache-first and would serve stale modules in dev)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('Service Worker registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('Service Worker registration failed: ', registrationError);
      });
  });
}

const app = (
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>
)
const root = document.getElementById('root')

// Bundles of the prerendered pages, loaded before React takes over so the page doesn't blink
const PAGE_BUNDLES = {
  '/devis': () => import('./pages/QuotePage'),
  '/rendez-vous': () => import('./pages/BookingPage'),
  '/audit': () => import('./pages/AuditPage'),
  ...Object.fromEntries(serviceLinks.map(({ slug }) => [`/${slug}`, () => import('./pages/ServicePage')])),
}

// - Home and /portfolio are prerendered at build time (scripts/prerender.mjs): reuse that HTML.
// - data-static: the HTML is there for search engines and the first paint; React replaces it.
// - Other pages are served from an empty shell (app.html) and rendered from scratch.
if ('static' in root.dataset) {
  const bundle = PAGE_BUNDLES[window.location.pathname.replace(/\/$/, '')]
  Promise.resolve(bundle?.()).catch(() => {}).then(() => createRoot(root).render(app))
} else if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
