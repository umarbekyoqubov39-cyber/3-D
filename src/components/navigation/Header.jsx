import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { site } from '../../data/site.js';
import { useScrolled } from '../../lib/hooks.js';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import './Header.css';

export default function Header() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useI18n();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container header__bar">
        <Logo />

        <nav className="nav" aria-label={t('nav.primary')}>
          {site.nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="nav__link">
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="header__tools">
          <LanguageSwitcher />
          <ThemeToggle />
          <button className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            <span className="visually-hidden">{open ? t('nav.closeMenu') : t('nav.openMenu')}</span>
            <span className="menu-toggle__line" />
            <span className="menu-toggle__line" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="container mobile-menu__nav" aria-label={t('nav.mobile')}>
          {site.nav.map((item, i) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="mobile-menu__link" style={{ '--i': i }}>
              <span className="mobile-menu__index">0{i + 1}</span>
              {t(item.key)}
            </NavLink>
          ))}
          <div className="mobile-menu__prefs">
            <span className="eyebrow">{t('nav.language')}</span>
            <LanguageSwitcher variant="full" />
          </div>
        </nav>
      </div>
    </header>
  );
}
