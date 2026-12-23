/**
 * BRAND PALETTE — single source of truth for JS (3D scene, meta theme-color).
 * CSS mirrors these values in src/styles/tokens.css.
 *
 * Extracted automatically from the supplied logo (pixel analysis, 1,391
 * foreground pixels clustered):
 *   ink      #0A0E1A  logo background (all four corners)
 *   copper   #D87830  dominant mark colour
 *   copper-m #BD6320  gradient median
 *   copper-l #EB9442  gradient highlight
 *   copper-d #5C3A21  gradient shadow
 * Everything else is a neutral derived from the ink (dark mode) or a soft
 * stone tone (light mode) — no unrelated hues.
 */
export const BRAND = {
  ink: '#0a0e1a',
  copper: '#d87830',
  copperMid: '#bd6320',
  copperLight: '#eb9442',
  copperDeep: '#5c3a21',
};

export const THEME_SURFACES = {
  dark: { page: '#0a0e1a', stage: '#0c111d', floor: '#0e1320', meta: '#0a0e1a' },
  light: { page: '#e6e3dc', stage: '#dcd8d0', floor: '#d2cdc3', meta: '#e6e3dc' },
};
