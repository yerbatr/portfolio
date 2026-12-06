import { useTranslation } from 'react-i18next';
import { PageHeading } from './PageHeading';
import { contentCardClass } from './pageStyles';

export function AchievementsPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.achievementsTitle" />
      <p className={`${contentCardClass} leading-7 text-neutral-400`}>{t('achievements.empty')}</p>
    </section>
  );
}
