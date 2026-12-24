import { Link } from 'react-router-dom';
import { ChevronsRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../i18n/context';

export default function NotFoundPage() {
  const { t } = useI18n();

  usePageMeta({ title: `${t('notFound.title')} | Willy Dev`, path: '/', noindex: true });

  return (
    <main>
      <PageHeader eyebrow="404" title={t('notFound.title')} text={t('notFound.text')}>
        <div className="tool-cta-links">
          <Link to="/" className="btn-pill">
            {t('notFound.home')}
            <span className="circle-icon" aria-hidden="true"><ChevronsRight size={16} /></span>
          </Link>
          <Link to="/portfolio" className="btn-pill">
            Portfolio
            <span className="circle-icon" aria-hidden="true"><ChevronsRight size={16} /></span>
          </Link>
        </div>
      </PageHeader>
    </main>
  );
}
