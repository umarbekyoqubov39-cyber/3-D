import { useState } from 'react';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import './Portrait.css';

/**
 * The single place where portraits are rendered.
 *
 * - Frames the original image with object-fit: cover at a fixed ratio, so
 *   files are never stretched; `ratio="natural"` shows the full image.
 * - Applies each person's focus point / display inset from people.js.
 * - Shows every photograph exactly as supplied (no filters).
 * - Falls back to a monogram panel when no photograph exists. It never
 *   substitutes another face.
 */
export default function Portrait({
  person,
  ratio = '4 / 5',
  priority = false,
  sizes = '(max-width: 700px) 100vw, 33vw',
  className = '',
  showPending = true,
}) {
  const [loaded, setLoaded] = useState(false);
  const { t } = useI18n();
  const p = person.portrait;
  const style = { aspectRatio: ratio === 'natural' ? (p ? `${p.width} / ${p.height}` : '4 / 5') : ratio };

  if (!p) {
    return (
      <div className={`portrait portrait--empty ${className}`} style={style} role="img" aria-label={t('common.portraitMissing', { name: person.name })}>
        <span className="portrait__monogram" aria-hidden="true">{person.initials}</span>
        {showPending && <span className="portrait__pending">{t('common.portraitPending')}</span>}
      </div>
    );
  }

  const imgStyle = {
    objectPosition: p.focus || '50% 30%',
    ...(p.inset ? { '--inset': p.inset, transformOrigin: p.origin || 'center' } : null),
  };

  return (
    <div className={`portrait ${loaded ? 'is-loaded' : ''} ${p.tone === 'colour' ? 'portrait--colour' : ''} ${p.inset ? 'portrait--inset' : ''} ${className}`} style={style}>
      <img
        src={p.src}
        alt={t('common.portraitOf', { name: person.name })}
        width={p.width}
        height={p.height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        style={imgStyle}
        onLoad={() => setLoaded(true)}
        ref={(img) => { if (img && img.complete && img.naturalWidth && !loaded) setLoaded(true); }}
      />
    </div>
  );
}
