import { usePageTitle } from '../lib/hooks.js';
import { useI18n } from '../i18n/I18nProvider.jsx';
import Rich from '../i18n/Rich.jsx';
import ArrowLink from '../components/ui/ArrowLink.jsx';
import './pages.css';

export default function NotFoundPage() {
  const { t } = useI18n();
  usePageTitle('404');
  return (
    <section className="page-hero not-found">
      <div className="container">
        <p className="eyebrow">{t('notFound.eyebrow')}</p>
        <h1 className="display page-hero__title"><Rich text={t('notFound.title')} /></h1>
        <p className="lead">{t('notFound.lead')}</p>
        <div style={{ marginTop: '2.5rem' }}><ArrowLink to="/people" variant="button">{t('notFound.back')}</ArrowLink></div>
      </div>
    </section>
  );
}
