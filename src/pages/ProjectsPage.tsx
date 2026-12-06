import { ExternalLink } from 'lucide-react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { TechnologyMark } from '../components/TechnologyMark';
import { portfolioData } from '../data/portfolio';
import { PageHeading } from './PageHeading';
import { contentCardClass } from './pageStyles';

function followCardPointer(event: ReactPointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
}

export function ProjectsPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.projectsTitle" />
      <div className="grid items-stretch gap-4 md:grid-cols-2">
        {portfolioData.projects.map((project) => (
          <Reveal key={project.id}>
          <article onPointerMove={followCardPointer} className={`${contentCardClass} interactive-card flex h-full flex-col`}>
            <p className="text-sm text-neutral-400">{t(project.contextKey)}</p>
            <h2 className="mt-3 text-xl font-medium text-white">{project.name}</h2>
            <p className="mt-3 flex-1 leading-7 text-neutral-400">{t(project.descriptionKey)}</p>
            <h3 className="sr-only">{t('projects.technologies')}</h3>
            <ul aria-label={t('projects.technologies')} className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li className="technology-chip rounded bg-neutral-900 px-2 py-1 text-xs text-neutral-400" key={technology}>
                  <TechnologyMark name={technology} />
                  {technology}
                </li>
              ))}
            </ul>
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('common.viewRepository', { name: project.name })}
              className="project-link mt-auto inline-flex w-fit items-center gap-2 rounded pt-6 text-sm text-neutral-200 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {t('common.viewRepository', { name: project.name })}
              <ExternalLink aria-hidden="true" size={14} />
            </a>
          </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
