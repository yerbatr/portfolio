import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { SectionNavigation } from '../components/SectionNavigation';

export function SiteLayout() {
  const { i18n, t } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage ?? 'en';
  }, [i18n, i18n.resolvedLanguage]);

  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="sr-only z-50 rounded bg-white px-4 py-2 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t('common.skipToContent')}
      </a>
      <Navbar />
      {pathname === '/' && <SectionNavigation />}
      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
