import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { PageHeading } from './PageHeading';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-5">
      <PageHeading titleKey="page.notFoundTitle" />
      <Link
        className="inline-flex rounded border border-neutral-700 px-4 py-2 text-sm text-neutral-200 hover:border-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-200"
        to="/"
      >
        {t('navigation.home')}
      </Link>
    </section>
  );
}
