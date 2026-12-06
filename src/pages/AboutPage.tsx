import { useTranslation } from 'react-i18next';
import { PageHeading } from './PageHeading';
import { contentCardClass } from './pageStyles';

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      <PageHeading titleKey="page.aboutTitle" />
      <div className={contentCardClass}>
        <p className="max-w-3xl leading-7 text-neutral-300">{t('about.summary')}</p>
        <h2 className="mt-8 text-lg font-medium text-white">{t('about.focusTitle')}</h2>
        <p className="mt-2 leading-7 text-neutral-400">{t('about.focus')}</p>
      </div>
    </section>
  );
}
