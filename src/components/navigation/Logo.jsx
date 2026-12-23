import { Link } from 'react-router-dom';
import { site } from '../../data/site.js';
import { useI18n } from '../../i18n/I18nProvider.jsx';

/** The organisation's logo (high-resolution, transparent: one file for both themes). */
export default function Logo({ className = '', linked = true }) {
  const { t } = useI18n();
  const file = site.logo;
  const img = <img src={file.src} width={file.width} height={file.height} alt={site.name} className="logo__img" decoding="async" />;
  if (!linked) return <span className={`logo ${className}`}>{img}</span>;
  return (
    <Link to="/" className={`logo ${className}`} aria-label={`${site.name} — ${t('nav.home')}`}>
      {img}
    </Link>
  );
}
