import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { TechnologyMark } from '../components/TechnologyMark';
import { portfolioData } from '../data/portfolio';
import { PageHeading } from './PageHeading';
import { contentCardClass } from './pageStyles';

export function SkillsPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.skillsTitle" />
      <div className="skills-grid">
        {portfolioData.skillGroups.map((group) => (
          <Reveal key={group.titleKey}>
            <section className={`${contentCardClass} interactive-card skill-card flex h-full min-h-48 flex-col`}>
              <h2 className="min-h-7 text-lg font-medium text-white">{t(group.titleKey)}</h2>
              <ul className="mt-4 flex min-w-0 flex-wrap content-start gap-2">
                {group.items.map((skill) => (
                  <li className="technology-chip max-w-full rounded border border-neutral-800 px-2.5 py-1.5 font-mono text-xs text-neutral-300" key={skill}>
                    <TechnologyMark name={skill} />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
