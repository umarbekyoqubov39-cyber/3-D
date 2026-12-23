import { useTheme } from '../../theme/ThemeProvider.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import './Header.css';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  const label = theme === 'dark' ? t('nav.toLight') : t('nav.toDark');
  return (
    <button type="button" className={`theme-toggle theme-toggle--${theme}`} onClick={toggle} aria-label={label} title={label}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="7.5" fill="none" stroke="currentColor" />
        <path className="theme-toggle__half" d="M9 1.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" />
      </svg>
    </button>
  );
}
