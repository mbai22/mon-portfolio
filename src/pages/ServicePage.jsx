import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronsRight, Plus } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { useCategoryLabel, useLocalizedSection, useProjects } from '../content/useContent';
import { usePageMeta, SITE_URL } from '../hooks/usePageMeta';
import { designWorks, videoWorks } from '../data/portfolio';
import { serviceLinks, servicePath } from '../data/serviceLinks';
import { servicePages } from '../data/servicePages';
import arabic from '../data/servicePages.ar';
import english from '../data/servicePages.en';
import { WHATSAPP_NUMBER } from '../data/social';
import { useI18n } from '../i18n/context';
import { localizedPath } from '../i18n/routes';

const TRANSLATIONS = { en: english, ar: arabic };
// Isolated so the amount keeps its order inside Arabic text
const Fcfa = ({ n, plus }) => <bdi dir="ltr">{plus && '+ '}{new Intl.NumberFormat('fr-FR').format(n)} FCFA</bdi>;
// Keeps the order of `ids` and skips what no longer exists
const pick = (list, ids = []) => ids.map((id) => list?.find((x) => x.id === id)).filter(Boolean);

function Examples({ page, projects }) {
  const { t } = useI18n();
  const label = useCategoryLabel();
  if (page.works) {
    return (
      <div className="pf-design-grid">
        {pick(designWorks, page.works).map((work) => (
          <figure key={work.id} className="pf-design-item sp-work">
            <img src={work.image} alt={`${work.title}, ${t('pf.made', { category: label(work.category).toLowerCase(), client: work.client })}`} loading="lazy" />
            <figcaption className="pf-design-caption">
              <span className="pf-design-category">{work.client}</span>
              <span className="pf-design-title">{work.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }
  if (page.videos) {
    return (
      <div className="cards-grid">
        {pick(videoWorks, page.videos).map((video) => (
          <figure key={video.id} className="sp-video">
            <video src={video.src} poster={video.poster} controls preload="none" playsInline aria-label={video.title} />
            <figcaption>{video.title}</figcaption>
          </figure>
        ))}
      </div>
    );
  }
  return (
    <div className="cards-grid cards-grid-2">
      {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
    </div>
  );
}

// Service landing pages (see src/data/serviceLinks.js)
export default function ServicePage({ service }) {
  const { t, locale } = useI18n();
  const page = { ...servicePages[service.key], ...TRANSLATIONS[locale]?.[service.key] };
  const estimator = useLocalizedSection('estimator');
  const { projects } = useProjects();
  const path = `/${service.slug}`;
  const url = SITE_URL + localizedPath(path, locale);

  const prices = pick(estimator.projectTypes, page.priceTypes);
  const options = pick(estimator.options, page.priceOptions);
  const examples = page.projectTypes ? projects.filter((p) => page.projectTypes.includes(p.kind)).slice(0, 2) : [];
  const hasExamples = page.works || page.videos || examples.length > 0;
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(page.whatsapp)}`;

  usePageMeta({
    title: page.title,
    description: page.description,
    path,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: page.h1,
          serviceType: page.serviceType,
          description: page.description,
          url,
          provider: { '@id': `${SITE_URL}/#service` },
          areaServed: [{ '@type': 'City', name: "N'Djamena" }, { '@type': 'Country', name: 'Tchad' }],
          offers: prices.map((p) => ({
            '@type': 'Offer',
            name: p.label,
            priceSpecification: { '@type': 'PriceSpecification', minPrice: Number(p.base), priceCurrency: 'XAF' },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t('sp.home'), item: SITE_URL + localizedPath('/', locale) },
            { '@type': 'ListItem', position: 2, name: page.eyebrow, item: url },
          ],
        },
      ],
    },
  });

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [service.key]);

  return (
    <main>
      <PageHeader eyebrow={page.eyebrow} title={page.h1} text={page.intro}>
        <div className="sp-actions">
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-pill">
            {t('sp.quote')}
            <span className="circle-icon"><WhatsAppIcon size={16} /></span>
          </a>
          <Link to="/devis" className="btn-ghost">{t('sp.estimate')}</Link>
        </div>
      </PageHeader>

      <section className="section section-light">
        <div className="container sp-intro">
          <div className="article-body">
            {page.body.map((block) => (typeof block === 'string'
              ? <p key={block}>{block}</p>
              : <h2 key={block.h2}>{block.h2}</h2>))}
          </div>
          <aside className="tool-card sp-prices">
            <h2 className="display">{t('sp.prices')}</h2>
            <ul>
              {prices.map((p) => (
                <li key={p.id}>
                  <span><strong>{p.label}</strong>{p.description}</span>
                  <span className="sp-price">{t('sp.from')} <Fcfa n={p.base} /></span>
                </li>
              ))}
            </ul>
            {options.length > 0 && (
              <>
                <h3>{t('sp.options')}</h3>
                <ul className="sp-options">
                  {options.map((o) => <li key={o.id}><span>{o.label}</span><span className="sp-price"><Fcfa n={o.price} plus /></span></li>)}
                </ul>
              </>
            )}
            <p className="tool-help">{t('sp.note')}</p>
          </aside>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head"><h2 className="section-title">{page.includedTitle}</h2></div>
          <ul className="sp-included">
            {page.included.map((item) => (
              <li key={item.title}>
                <h3 className="display">{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {hasExamples && (
        <section className="section section-light">
          <div className="container">
            <div className="section-head"><h2 className="section-title">{page.examplesTitle}</h2></div>
            <Examples page={page} projects={examples} />
            <p className="sp-more">
              <Link to="/portfolio" className="btn-pill">
                {t('sp.portfolio')}
                <span className="circle-icon"><ChevronsRight size={16} /></span>
              </Link>
            </p>
          </div>
        </section>
      )}

      <section className="section section-dark faq-section">
        <div className="container sp-faq">
          <div className="section-head"><h2 className="section-title">{t('sp.faq')}</h2></div>
          <div className="faq-list">
            {page.faq.map((item, i) => (
              <details key={item.q} className="faq-item" open={i === 0}>
                <summary className="faq-question">
                  <span className="faq-question-text display">{item.q}</span>
                  <span className="faq-icon" aria-hidden="true"><Plus size={14} /></span>
                </summary>
                <div className="faq-answer"><p>{item.a}</p></div>
              </details>
            ))}
          </div>
          {/* Articles are in French only */}
          {locale === 'fr' && <p className="sp-post">{t('sp.read')} <Link to={`/blog/${page.post.slug}`}>{page.post.label}</Link></p>}
        </div>
      </section>

      <section className="section section-darker sp-others">
        <div className="container">
          <Eyebrow>{t('sp.others')}</Eyebrow>
          <ul className="service-links">
            {serviceLinks.filter((s) => s.key !== service.key).map((s) => (
              <li key={s.key}><Link to={servicePath(s, locale)}>{t(`servicePages.${s.key}`)} <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
