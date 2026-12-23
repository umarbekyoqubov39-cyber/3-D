import { LANGUAGES, DICTIONARIES, useI18n } from '../../i18n/I18nProvider.jsx';
import './Header.css';

/** UZ / RU / EN segmented switch. Changing language keeps the current route. */
export default function LanguageSwitcher({ variant = 'compact' }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div className={`lang-switch lang-switch--${variant}`} role="group" aria-label={t('nav.language')}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className={code === lang ? 'is-active' : ''}
          aria-pressed={code === lang}
          title={DICTIONARIES[code].meta.label}
          onClick={() => setLang(code)}
        >
          {variant === 'full' ? DICTIONARIES[code].meta.label : DICTIONARIES[code].meta.short}
        </button>
      ))}
    </div>
  );
}
