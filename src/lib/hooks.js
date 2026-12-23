import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site.js';
import { useI18n } from '../i18n/I18nProvider.jsx';

/** Sets the document title for a page (re-runs when the language changes). */
export function usePageTitle(title) {
  const { t, lang } = useI18n();
  useEffect(() => {
    document.title = title ? `${title} — ${site.name}` : `${site.name} — ${t('site.descriptor')}`;
  }, [title, t, lang]);
}

/** Returns [ref, visible]; visible becomes true once the element enters view. */
export function useInView(options = { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    if (typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect(); }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);
  return [ref, visible];
}

/** True once the page has scrolled past `offset` pixels. */
export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
}

/** True on coarse-pointer (touch) devices. */
export function useCoarsePointer() {
  const [coarse] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches);
  return coarse;
}
