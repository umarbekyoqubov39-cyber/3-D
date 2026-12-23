import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../navigation/Header.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';

/** Site shell: header and page outlet. Resets scroll on navigation. */
export default function Layout() {
  const { pathname } = useLocation();
  const { t } = useI18n();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <a href="#main" className="visually-hidden">{t('common.skipToContent')}</a>
      <Header />
      <main id="main" className="page">
        <Outlet />
      </main>
    </>
  );
}
