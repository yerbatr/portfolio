import { useTranslation } from 'react-i18next';
import { portfolioData } from '../data/portfolio';
import { PageHeading } from './PageHeading';
import { contentCardClass } from './pageStyles';

export function ExperiencePage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.experienceTitle" />
      <ol className="space-y-4 border-l border-neutral-800 pl-6">
        {portfolioData.experience.map((item) => (
          <li className={`${contentCardClass} timeline-entry`} key={item.organization}>
            <p className="font-mono text-sm text-neutral-400">{t(item.periodKey)}</p>
            <h2 className="mt-3 text-xl font-medium text-white">{item.organization}</h2>
            <p className="mt-2 text-neutral-300">{t(item.positionKey)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
