/**
 * Organisation-level settings. All visible texts live in the locale files
 * (src/i18n/locales).
 */
export const site = {
  name: 'Zamonaviy Digital',
  // Logo: the organisation's own high-resolution file (ZamonAgency-Front-main/
  // public/images/logo.png, kept unchanged as public/brand/logo-source.png),
  // cropped to its edges. Transparent, so one file serves both themes.
  logo: { src: '/brand/logo.png', width: 349, height: 160 },
  // The Members page opens on this profile.
  defaultMemberId: 'raxmatullo',
  nav: [
    { to: '/', key: 'nav.home', end: true },
    { to: '/people', key: 'nav.people' },
  ],
};
