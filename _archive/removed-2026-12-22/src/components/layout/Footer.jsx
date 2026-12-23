import { Link } from 'react-router-dom';
import { site } from '../../data/site.js';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import Rich from '../../i18n/Rich.jsx';
import './Footer.css';

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <p className="footer__statement display"><Rich text={t('site.tagline')} /></p>
          <nav className="footer__nav" aria-label={t('nav.footer')}>
            {site.nav.map((item) => <Link key={item.to} to={item.to}>{t(item.key)}</Link>)}
          </nav>
        </div>
        <div className="footer__bottom">
          <span className="footer__mark">{site.name}</span>
          <p className="footer__notice">{t('site.sampleNotice')}</p>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
