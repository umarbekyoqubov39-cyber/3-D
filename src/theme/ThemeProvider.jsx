import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { THEME_SURFACES } from './palette.js';

/**
 * Dark / light theme. The initial value is applied before React loads by an
 * inline script in index.html (no flash); this provider keeps it in sync.
 */
const STORAGE_KEY = 'pd-theme';
export const THEME_COLORS = { dark: THEME_SURFACES.dark.meta, light: THEME_SURFACES.light.meta };
const ThemeContext = createContext(null);

function initialTheme() {
  const attr = document.documentElement.dataset.theme;
  return attr === 'light' || attr === 'dark' ? attr : 'dark';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* ignore */ }
    const id = setTimeout(() => root.classList.remove('theme-switching'), 450);
    return () => clearTimeout(id);
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  const value = useMemo(() => ({ theme, setTheme, toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
