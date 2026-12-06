import { NavLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { t } = useTranslation();

  return (
    <header className="border-b border-neutral-800 bg-neutral-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          aria-label={t('common.homeLink')}
          className="font-mono text-sm font-semibold tracking-wide text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-200"
        >
          YN<span className="text-neutral-500">.</span>
        </NavLink>

        <LanguageSwitcher />
      </div>
    </header>
  );
}
