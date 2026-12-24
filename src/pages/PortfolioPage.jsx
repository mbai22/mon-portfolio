import { useEffect, useState } from 'react';
import { Code2, PenTool, Clapperboard, Play, X, ChevronsRight, SplitSquareHorizontal } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import BeforeAfterList from '../components/BeforeAfter';
import ProjectCard from '../components/ProjectCard';
import { useContent, useProjects } from '../content/useContent';
import { usePageMeta, SITE_URL } from '../hooks/usePageMeta';
import { useSectionNav } from '../hooks/useSectionNav';
import { useI18n } from '../i18n/context';

// Filter tabs only list categories that actually have work in them
const usedCategories = (categories, works) => ['Tous', ...categories.filter((c) => works.some((w) => w.category === c))];
// 'Tous' stays the internal value of the "all" filter; only its label is translated

// Describes the MP4 videos to search engines (Google needs a poster and an upload date)
const videoJsonLd = (videos) => ({
  '@context': 'https://schema.org',
  '@graph': videos.filter((v) => v.src && v.poster && v.uploadDate).map((v) => ({
    '@type': 'VideoObject',
    name: v.title,
    description: [v.title, v.category, v.client && `réalisé pour ${v.client}`].filter(Boolean).join(', ') + '. Montage vidéo par Willy Dev, N\'Djamena.',
    thumbnailUrl: new URL(v.poster, SITE_URL).href,
    contentUrl: new URL(v.src, SITE_URL).href,
    uploadDate: `${v.uploadDate}T12:00:00+01:00`,
    duration: v.duration ? `PT${v.duration}S` : undefined,
  })),
});

function useFilter(items, key, allLabel = 'Tous') {
  const [active, setActive] = useState(allLabel);
  const filtered = active === allLabel ? items : items.filter((item) => item[key] === active);
  return { active, setActive, filtered };
}

function FilterTabs({ options, active, onChange }) {
  const { t } = useI18n();
  return (
    <div className="pill-tabs">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`pill-tab${active === option ? ' active' : ''}`}
        >
          {option === 'Tous' ? t('pf.all') : option}
        </button>
      ))}
    </div>
  );
}

function SectionHead({ eyebrow, title, text, children }) {
  return (
    <div className="pf-head">
      <div className="pf-head-text">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="section-title">{title}</h2>
        <p className="section-text">{text}</p>
      </div>
      {children}
    </div>
  );
}

function EmptyState({ icon, title, text }) {
  const goTo = useSectionNav();
  return (
    <div className="pf-empty">
      <span className="pf-empty-icon">{icon}</span>
      <h3 className="pf-empty-title display">{title}</h3>
      <p>{text}</p>
      <a href="/#contact" onClick={goTo('contact')} className="btn-pill">
        Demander un devis
        <span className="circle-icon"><ChevronsRight size={16} /></span>
      </a>
    </div>
  );
}

function Lightbox({ work, onClose }) {
  const { t } = useI18n();
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="pf-lightbox" role="dialog" aria-modal="true" aria-label={work.title} onClick={onClose}>
      <button className="pf-lightbox-close" onClick={onClose} aria-label={t('pf.close')}>
        <X size={22} />
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={work.image} alt={work.title} />
        <figcaption>
          <strong>{work.title}</strong>
          {work.client && <span> · {work.client}</span>}
        </figcaption>
      </figure>
    </div>
  );
}

function VideoCard({ video }) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const poster = video.poster ?? (video.youtubeId ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg` : undefined);

  return (
    <article className={`pf-video${video.vertical ? ' is-vertical' : ''}`}>
      <div className="pf-video-frame">
        {playing ? (
          video.youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <video src={video.src} poster={poster} controls autoPlay playsInline />
          )
        ) : (
          <button className="pf-video-poster" onClick={() => setPlaying(true)} aria-label={t('pf.play', { title: video.title })}>
            {poster && <img src={poster} alt="" loading="lazy" />}
            <span className="pf-video-play"><Play size={24} fill="currentColor" /></span>
          </button>
        )}
      </div>
      <div className="pf-video-body">
        <span className="media-card-kicker display">{video.category}</span>
        <h3 className="media-card-title">{video.title}</h3>
        {video.client && <p className="media-card-meta">{video.client}</p>}
      </div>
    </article>
  );
}

export default function PortfolioPage() {
  const { projects, filters } = useProjects();
  const { t } = useI18n();
  const { designWorks, designCategories, videoWorks, videoCategories, beforeAfter = [] } = useContent();
  const designFilters = usedCategories(designCategories, designWorks);
  const videoFilters = usedCategories(videoCategories, videoWorks);
  const sections = [
    { id: 'realisations-code', label: t('pf.sectionDev'), icon: Code2, count: projects.length },
    { id: 'realisations-design', label: t('pf.sectionDesign'), icon: PenTool, count: designWorks.length },
    { id: 'realisations-video', label: t('pf.sectionVideo'), icon: Clapperboard, count: videoWorks.length },
    ...(beforeAfter.length ? [{ id: 'avant-apres', label: t('pf.sectionBa'), icon: SplitSquareHorizontal, count: beforeAfter.length }] : []),
  ];
  const code = useFilter(projects, 'type');
  const design = useFilter(designWorks, 'category');
  const video = useFilter(videoWorks, 'category');
  const wideVideos = video.filtered.filter((item) => !item.vertical);
  const verticalVideos = video.filtered.filter((item) => item.vertical);
  const [openWork, setOpenWork] = useState(null);
  const goTo = useSectionNav();

  usePageMeta({
    title: "Portfolio : applications web et mobiles, design graphique, montage vidéo | Willy Dev",
    description: "Toutes les réalisations de Willy Dev à N'Djamena : sites internet et applications web et mobiles, logos et identités visuelles, montages vidéo.",
    path: '/portfolio',
    jsonLd: videoJsonLd(videoWorks),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <header className="pf-hero section-darker">
        <div className="container section-head">
          <Eyebrow>{t('pf.eyebrow')}</Eyebrow>
          <h1 className="section-title">{t('pf.title')}</h1>
          <p className="section-text">
            {t('pf.text')}
          </p>
          <nav className="pf-jump" aria-label={t('pf.jump')}>
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} onClick={scrollTo(section.id)} className="pf-jump-link">
                <span className="pf-jump-icon"><section.icon size={18} /></span>
                <span className="pf-jump-label">{section.label}</span>
                <span className={`pf-jump-count${section.count ? '' : ' soon'}`}>{section.count || t('pf.soon')}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="realisations-code" className="section section-light pf-section">
        <div className="container">
          <SectionHead
            eyebrow={t('pf.devEyebrow')}
            title={t('pf.devTitle')}
            text={t('pf.devText')}
          >
            <FilterTabs options={filters} active={code.active} onChange={code.setActive} />
          </SectionHead>
          <div className="cards-grid">
            {code.filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="realisations-design" className="section section-dark pf-section">
        <div className="container">
          <SectionHead
            eyebrow={t('pf.designEyebrow')}
            title={t('pf.designTitle')}
            text={t('pf.designText')}
          >
            {designWorks.length > 0 && (
              <FilterTabs options={designFilters} active={design.active} onChange={design.setActive} />
            )}
          </SectionHead>
          {designWorks.length > 0 ? (
            <div className="pf-design-grid">
              {design.filtered.map((work) => (
                <button
                  key={work.id}
                  className={`pf-design-item${work.category === 'Logo' ? ' is-logo' : ''}`}
                  onClick={() => setOpenWork(work)}
                  aria-label={t('pf.zoom', { title: work.title })}
                >
                  <img src={work.image} alt={`${work.title}, ${work.category.toLowerCase()} réalisé pour ${work.client}`} loading="lazy" />
                  <span className="pf-design-caption">
                    <span className="pf-design-category">{work.category}</span>
                    <span className="pf-design-title">{work.title}</span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<PenTool size={26} />}
              title={t('pf.designEmptyTitle')}
              text={t('pf.designEmptyText')}
            />
          )}
        </div>
      </section>

      <section id="realisations-video" className="section section-light pf-section">
        <div className="container">
          <SectionHead
            eyebrow={t('pf.videoEyebrow')}
            title={t('pf.videoTitle')}
            text={t('pf.videoText')}
          >
            {videoWorks.length > 0 && (
              <FilterTabs options={videoFilters} active={video.active} onChange={video.setActive} />
            )}
          </SectionHead>
          {videoWorks.length > 0 ? (
            <div className="pf-video-groups">
              {wideVideos.length > 0 && (
                <div className="pf-video-grid">
                  {wideVideos.map((item) => <VideoCard key={item.id} video={item} />)}
                </div>
              )}
              {verticalVideos.length > 0 && (
                <div className="pf-video-grid is-vertical">
                  {verticalVideos.map((item) => <VideoCard key={item.id} video={item} />)}
                </div>
              )}
            </div>
          ) : (
            <EmptyState
              icon={<Clapperboard size={26} />}
              title={t('pf.videoEmptyTitle')}
              text={t('pf.videoEmptyText')}
            />
          )}
          <div className="cards-cta">
            <a href="/#contact" onClick={goTo('contact')} className="btn-pill">
              {t('pf.cta')}
              <span className="circle-icon"><ChevronsRight size={16} /></span>
            </a>
          </div>
        </div>
      </section>

      {beforeAfter.length > 0 && (
        <section id="avant-apres" className="section section-dark pf-section">
          <div className="container">
            <SectionHead
              eyebrow={t('pf.baEyebrow')}
              title={t('pf.baTitle')}
              text={t('pf.baText')}
            />
            <BeforeAfterList items={beforeAfter} />
          </div>
        </section>
      )}

      {openWork && <Lightbox work={openWork} onClose={() => setOpenWork(null)} />}
    </main>
  );
}
