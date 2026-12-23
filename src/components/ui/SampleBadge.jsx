import { useI18n } from '../../i18n/I18nProvider.jsx';
import './ui.css';

/** Marks content that is placeholder text, not real information. */
export default function SampleBadge({ label, compact = false }) {
  const { t } = useI18n();
  const text = label ?? t('common.sample');
  return (
    <span className={`sample-badge ${compact ? 'sample-badge--compact' : ''}`} title={t('common.sampleTitle')}>
      <span className="sample-badge__dot" aria-hidden="true" />
      {compact ? <span className="visually-hidden">{text}</span> : text}
    </span>
  );
}
