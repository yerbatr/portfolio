import { useTranslation } from 'react-i18next';
import { PageHeading } from './PageHeading';

export function AchievementsPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.achievementsTitle" />
      <div className="flex items-center gap-4 border-l border-neutral-700 py-3 pl-5">
        <span className="text-neutral-400">{t('achievements.empty')}</span>
      </div>
    </section>
  );
}
