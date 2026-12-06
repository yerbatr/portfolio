import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { SiteLayout } from './layouts/SiteLayout';
import { useReducedMotion } from './hooks/useReducedMotion';
import { NotFoundPage } from './pages/NotFoundPage';
import { PortfolioPage } from './pages/PortfolioPage';

type PageKey = 'page.homeTitle' | 'page.aboutTitle' | 'page.educationTitle' | 'page.experienceTitle' | 'page.skillsTitle' | 'page.projectsTitle' | 'page.achievementsTitle' | 'page.beyondCodingTitle' | 'page.contactTitle' | 'page.notFoundTitle';

function RoutePage({ titleKey, children }: { titleKey: PageKey; children: ReactNode }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const title = t(titleKey);
  useEffect(() => {
    document.title = t('metadata.title', { pageTitle: title });
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('metadata.description'));
  }, [t, title]);
  return (
    <div
      key={pathname}
      data-route-entry
      data-route-path={pathname}
      data-motion={reducedMotion ? 'reduced' : 'full'}
      className="route-entry"
    >
      {children}
    </div>
  );
}

export function AppRoutes() {
  return <Routes>
    <Route element={<SiteLayout />}>
      <Route index element={<RoutePage titleKey="page.homeTitle"><PortfolioPage /></RoutePage>} />
      <Route path="about" element={<Navigate to="/#about" replace />} />
      <Route path="education" element={<Navigate to="/#education" replace />} />
      <Route path="experience" element={<Navigate to="/#experience" replace />} />
      <Route path="skills" element={<Navigate to="/#skills" replace />} />
      <Route path="projects" element={<Navigate to="/#projects" replace />} />
      <Route path="achievements" element={<Navigate to="/#achievements" replace />} />
      <Route path="beyond-coding" element={<Navigate to="/#beyond-coding" replace />} />
      <Route path="contact" element={<Navigate to="/#contact" replace />} />
      <Route path="*" element={<RoutePage titleKey="page.notFoundTitle"><NotFoundPage /></RoutePage>} />
    </Route>
  </Routes>;
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
