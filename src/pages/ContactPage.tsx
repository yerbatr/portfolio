import { ExternalLink, GraduationCap, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { TechnologyMark } from '../components/TechnologyMark';
import { portfolioData } from '../data/portfolio';
import { PageHeading } from './PageHeading';
import { contentCardClass } from './pageStyles';

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.contactTitle" />
      <p className="text-neutral-400">{t('contact.intro')}</p>
      <div className="grid gap-4 md:grid-cols-2">
        <section className={contentCardClass}>
          <h2 className="flex items-center gap-2 text-lg font-medium text-white"><Mail aria-hidden="true" size={18} className="text-neutral-400" />{t('common.email')}</h2>
          <a
            className="mt-4 inline-block break-all text-neutral-200 underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4"
            href={`mailto:${portfolioData.identity.email}`}
          >
            {portfolioData.identity.email}
          </a>
          <div className="mt-4"><CopyEmailButton email={portfolioData.identity.email} /></div>
          <h3 className="mt-6 flex items-center gap-2 text-sm font-medium text-neutral-300"><GraduationCap aria-hidden="true" size={17} className="text-neutral-500" />{t('common.universityEmail')}</h3>
          <a
            className="mt-2 inline-block break-all text-sm text-neutral-400 underline decoration-neutral-800 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4"
            href={`mailto:${portfolioData.identity.universityEmail}`}
          >
            {portfolioData.identity.universityEmail}
          </a>
        </section>
        <section className={contentCardClass}>
          <h2 className="text-lg font-medium text-white">{t('contact.links.github')} / {t('contact.links.gitlab')}</h2>
          <ul className="mt-4 space-y-1">
            {portfolioData.contactLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-between rounded-md px-2 py-2 text-neutral-300 transition-colors hover:bg-neutral-900 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span className="inline-flex items-center gap-2"><TechnologyMark name={link.labelKey === 'contact.links.github' ? 'GitHub' : link.labelKey === 'contact.links.gitlab' ? 'GitLab' : 'LinkedIn'} />{t(link.labelKey)}</span>
                  <ExternalLink aria-hidden="true" size={14} className="text-neutral-600 transition-colors group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
