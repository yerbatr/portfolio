import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteCopy } from '../data/siteCopy';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-neutral-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-neutral-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
          <p className="mt-1 text-neutral-300">{siteCopy.footerSignature}</p>
        </div>
        <a
          href="#top"
          className="inline-flex w-fit items-center gap-2 rounded px-2 py-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-200"
        >
          {t('common.backToTop')}
          <ArrowUp aria-hidden="true" size={15} />
        </a>
      </div>
    </footer>
  );
}
