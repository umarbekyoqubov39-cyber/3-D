import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import uz from './locales/uz.js';
import ru from './locales/ru.js';
import en from './locales/en.js';

/**
 * Minimal i18n layer (no dependency).
 * - Uzbek is the default; the choice persists in localStorage.
 * - t('path.to.key', { vars }) returns the value for the active language,
 *   falling back to English, then to the key itself. Values may be strings,
 *   arrays or objects. {placeholders} in strings are interpolated.
 * - To add a language: add a locale file and list it in LANGUAGES.
 */
export const DICTIONARIES = { uz, ru, en };
export const LANGUAGES = ['uz', 'ru', 'en'];
export const DEFAULT_LANGUAGE = 'uz';
const STORAGE_KEY = 'pd-lang';

const lookup = (dict, key) => key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), dict);

export const interpolate = (str, vars) =>
  typeof str === 'string' && vars ? str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m)) : str;

export function translate(lang, key, vars) {
  const value = lookup(DICTIONARIES[lang], key) ?? lookup(DICTIONARIES.en, key) ?? key;
  return interpolate(value, vars);
}

function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch { /* storage unavailable */ }
  return DEFAULT_LANGUAGE;
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
  }, [lang]);

  const setLang = useCallback((next) => { if (LANGUAGES.includes(next)) setLangState(next); }, []);
  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}

/** Picks the active language from a multilingual value ({ uz, ru, en }) or returns plain values. */
export function localize(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value) && LANGUAGES.some((l) => l in value)) {
    return value[lang] ?? value[DEFAULT_LANGUAGE] ?? value.en;
  }
  return value;
}
