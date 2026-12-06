import { useTranslation } from 'react-i18next';
import { portfolioData } from '../data/portfolio';
import { PageHeading } from './PageHeading';
import { contentCardClass } from './pageStyles';

export function BeyondCodingPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.beyondCodingTitle" />
      <p className="text-neutral-400">{t('beyondCoding.intro')}</p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.interests.map((interest) => (
          <li className={contentCardClass} key={interest.key}>
            <span className="text-neutral-200">{t(interest.labelKey)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
