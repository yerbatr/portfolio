import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CopyEmailButton } from '../components/CopyEmailButton';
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
          <h2 className="text-lg font-medium text-white">{t('common.email')}</h2>
          <a
            className="mt-4 inline-block break-all text-neutral-200 underline decoration-neutral-700 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-200"
            href={`mailto:${portfolioData.identity.email}`}
          >
            {portfolioData.identity.email}
          </a>
          <div className="mt-4"><CopyEmailButton email={portfolioData.identity.email} /></div>
          <h3 className="mt-6 text-sm font-medium text-neutral-300">{t('common.universityEmail')}</h3>
          <a
            className="mt-2 inline-block break-all text-sm text-neutral-400 underline decoration-neutral-800 underline-offset-4 hover:text-white"
            href={`mailto:${portfolioData.identity.universityEmail}`}
          >
            {portfolioData.identity.universityEmail}
          </a>
        </section>
        <section className={contentCardClass}>
          <h2 className="text-lg font-medium text-white">{t('contact.links.github')} / {t('contact.links.gitlab')}</h2>
          <ul className="mt-4 space-y-3">
            {portfolioData.contactLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-200"
                >
                  {t(link.labelKey)}
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
