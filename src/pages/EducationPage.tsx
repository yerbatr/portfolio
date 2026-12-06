import { useTranslation } from 'react-i18next';
import { portfolioData } from '../data/portfolio';
import { PageHeading } from './PageHeading';
import { contentCardClass } from './pageStyles';

export function EducationPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.educationTitle" />
      <article className={contentCardClass}>
        <p className="font-mono text-sm text-neutral-400">{portfolioData.identity.studyPeriod}</p>
        <h2 className="mt-3 text-xl font-medium text-white">{portfolioData.identity.university}</h2>
        <p className="mt-2 text-neutral-300">{t('education.major')}</p>
      </article>
      <article className={contentCardClass}>
        <h2 className="text-lg font-medium text-white">{portfolioData.identity.previousSchool}</h2>
        <p className="mt-3 leading-7 text-neutral-400">{t('education.verification')}</p>
      </article>
    </section>
  );
}
