import { BrowserRouter, Route, Routes } from 'react-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { SiteLayout } from './layouts/SiteLayout';

type PageKey =
  | 'page.homeTitle'
  | 'page.aboutTitle'
  | 'page.educationTitle'
  | 'page.experienceTitle'
  | 'page.skillsTitle'
  | 'page.projectsTitle'
  | 'page.achievementsTitle'
  | 'page.beyondCodingTitle'
  | 'page.contactTitle'
  | 'page.notFoundTitle';

function FoundationPage({ titleKey }: { titleKey: PageKey }) {
  const { t } = useTranslation();
  const title = t(titleKey);

  useEffect(() => {
    document.title = t('metadata.title', { pageTitle: title });
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('metadata.description'));
  }, [t, title]);

  return (
    <section aria-labelledby="page-title" className="max-w-3xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-neutral-500">Yerbatyr Nursultan</p>
      <h1 id="page-title" className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-400 sm:text-lg">{t('page.stageNote')}</p>
    </section>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<FoundationPage titleKey="page.homeTitle" />} />
        <Route path="about" element={<FoundationPage titleKey="page.aboutTitle" />} />
        <Route path="education" element={<FoundationPage titleKey="page.educationTitle" />} />
        <Route path="experience" element={<FoundationPage titleKey="page.experienceTitle" />} />
        <Route path="skills" element={<FoundationPage titleKey="page.skillsTitle" />} />
        <Route path="projects" element={<FoundationPage titleKey="page.projectsTitle" />} />
        <Route path="achievements" element={<FoundationPage titleKey="page.achievementsTitle" />} />
        <Route path="beyond-coding" element={<FoundationPage titleKey="page.beyondCodingTitle" />} />
        <Route path="contact" element={<FoundationPage titleKey="page.contactTitle" />} />
        <Route path="*" element={<FoundationPage titleKey="page.notFoundTitle" />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
