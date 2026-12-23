import { useEffect, useRef, useState } from 'react';
import { createStudio, disposeObject } from './studio.js';
import { buildModelSubject } from './modelLoader.js';
import { prefersReducedMotion } from './webgl.js';
import StagePoster from './StagePoster.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { useTheme } from '../../theme/ThemeProvider.jsx';
import './stage.css';

/**
 * Interactive 360° viewer for a member's full-body GLB model. Loaded lazily
 * (its own chunk with three.js) and only when a model exists. Creates a fresh canvas per mount so
 * the WebGL context is fully released on unmount (also under StrictMode).
 */
export default function PersonViewer({ person, onError }) {
  const { t, lang } = useI18n();
  const { theme } = useTheme();
  const wrapRef = useRef(null);
  const hostRef = useRef(null);
  const studioRef = useRef(null);
  const subjectRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [rotating, setRotating] = useState(() => !prefersReducedMotion());
  const [wheelHint, setWheelHint] = useState(false);
  const [progress, setProgress] = useState(null);
  const [touch] = useState(() => matchMedia('(pointer: coarse)').matches);

  const themeRef = useRef(theme);
  themeRef.current = theme;

  /* Build the studio and subject once per person */
  useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    const canvas = document.createElement('canvas');
    canvas.className = 'viewer__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);

    let studio;
    try {
      studio = createStudio(canvas, { theme: themeRef.current, reducedMotion: prefersReducedMotion() });
    } catch (err) {
      console.error('[viewer] WebGL initialisation failed', err);
      canvas.remove();
      setStatus('error');
      onError?.('init');
      return undefined;
    }
    studioRef.current = studio;
    if (import.meta.env.DEV) window.__studio = studio; // debugging aid (dev only)

    const ro = new ResizeObserver(([entry]) => studio.resize(entry.contentRect.width, entry.contentRect.height));
    ro.observe(host);

    let inView = true;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      studio.setVisible(inView && !document.hidden);
    }, { threshold: 0.05 });
    io.observe(host);
    const onVisibility = () => studio.setVisible(inView && !document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    const onLost = (e) => { e.preventDefault(); if (!cancelled) { setStatus('error'); onError?.('context-lost'); } };
    canvas.addEventListener('webglcontextlost', onLost);

    (async () => {
      try {
        const subject = await buildModelSubject({ model: person.model, onProgress: (p) => !cancelled && setProgress(p) });
        if (cancelled) { disposeObject(subject); return; }
        subjectRef.current = subject;
        await studio.setSubject(subject);
        if (!cancelled) setStatus('ready');
      } catch (err) {
        console.error('[viewer] could not build subject', err);
        if (!cancelled) { setStatus('error'); onError?.('load'); }
      }
    })();

    return () => {
      cancelled = true;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      subjectRef.current = null;
      studioRef.current = null;
      studio.dispose();
      canvas.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [person.id]);

  /* Live theme + language updates without rebuilding the scene */
  useEffect(() => { studioRef.current?.setTheme(theme); }, [theme]);
  useEffect(() => { studioRef.current?.start(); }, [lang, status]);

  /* Wheel: scroll the page unless Ctrl/⌘ is held (then zoom the model) */
  useEffect(() => {
    const el = hostRef.current;
    let timer;
    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey) { e.preventDefault(); return; }
      e.stopPropagation();
      setWheelHint(true);
      clearTimeout(timer);
      timer = setTimeout(() => setWheelHint(false), 1400);
    };
    el.addEventListener('wheel', onWheel, { capture: true, passive: false });
    return () => { el.removeEventListener('wheel', onWheel, { capture: true }); clearTimeout(timer); };
  }, []);

  const toggleRotation = () => {
    const next = !rotating;
    setRotating(next);
    studioRef.current?.setAutoRotate(next);
  };

  const onKeyDown = (e) => {
    const s = studioRef.current;
    if (!s) return;
    if (e.key === '+' || e.key === '=') { s.zoom(0.85); e.preventDefault(); }
    else if (e.key === '-') { s.zoom(1.18); e.preventDefault(); }
    else if (e.key === ' ' && e.target === e.currentTarget) { toggleRotation(); e.preventDefault(); }
  };


  return (
    <div
      ref={wrapRef}
      className={`viewer viewer--${status}`}
      role="region"
      aria-label={t('viewer.label', { name: person.name })}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div ref={hostRef} className="viewer__host" />

      {status === 'loading' && (
        <div className="viewer__poster">
          <StagePoster
            person={person}
            loading
            message={progress != null ? `${t('viewer.loading')} · ${Math.round(progress * 100)}%` : t('viewer.loading')}
          />
        </div>
      )}

      <p className={`viewer__toast ${wheelHint ? 'is-visible' : ''}`} aria-hidden={!wheelHint}>{t('viewer.hintZoom')}</p>

      <div className="viewer__bar">
        <p className="viewer__hint">
          <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true"><path d="M1 6c3-4 17-4 20 0M1 6c3 4 17 4 20 0" fill="none" stroke="currentColor" strokeWidth="1" /><path d="M18 2.5l3 3.5-3.5 2" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
          {touch ? t('viewer.hintTouch') : <>{t('viewer.hintDrag')}<span className="viewer__hint-sep">·</span>{t('viewer.hintZoom')}</>}
        </p>
        <div className="viewer__controls">
          <button type="button" onClick={toggleRotation} aria-pressed={!rotating} aria-label={rotating ? t('viewer.pause') : t('viewer.play')} title={rotating ? t('viewer.pause') : t('viewer.play')}>
            {rotating
              ? <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2v10M10 2v10" stroke="currentColor" strokeWidth="1.5" /></svg>
              : <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 2l8 5-8 5z" fill="currentColor" /></svg>}
          </button>
          <button type="button" onClick={() => studioRef.current?.zoom(1.18)} aria-label={t('viewer.zoomOut')} title={t('viewer.zoomOut')}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
          <button type="button" onClick={() => studioRef.current?.zoom(0.85)} aria-label={t('viewer.zoomIn')} title={t('viewer.zoomIn')}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M7 2v10" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
          <button type="button" onClick={() => studioRef.current?.reset()} aria-label={t('viewer.reset')} title={t('viewer.reset')}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7a4.5 4.5 0 1 0 1.4-3.3" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M2.2 1.5v3h3" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
