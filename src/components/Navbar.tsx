import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';

const navigationItems = [
  ['/', 'navigation.home'],
  ['/about', 'navigation.about'],
  ['/education', 'navigation.education'],
  ['/experience', 'navigation.experience'],
  ['/skills', 'navigation.skills'],
  ['/projects', 'navigation.projects'],
  ['/achievements', 'navigation.achievements'],
  ['/beyond-coding', 'navigation.beyondCoding'],
  ['/contact', 'navigation.contact'],
] as const;

type NavigationLinksProps = { onNavigate?: () => void };

function NavigationLinks({ onNavigate }: NavigationLinksProps) {
  const { t } = useTranslation();

  return (
    <ul className="flex flex-col gap-1 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-4 lg:gap-y-1">
      {navigationItems.map(([path, labelKey]) => (
        <li key={path}>
          <NavLink
            to={path}
            end={path === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `block rounded px-2 py-2 text-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-200 ${isActive ? 'text-white' : 'text-neutral-400'}`
            }
          >
            {t(labelKey)}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

export function Navbar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const buttonLabel = isMenuOpen ? t('common.closeMenu') : t('common.openMenu');

  return (
    <header className="border-b border-neutral-800 bg-neutral-950/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          aria-label={t('common.homeLink')}
          className="font-mono text-sm font-semibold tracking-wide text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-200"
        >
          YN<span className="text-neutral-500">.</span>
        </NavLink>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <nav aria-label={t('common.primaryNavigation')}>
              <NavigationLinks />
            </nav>
          </div>
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-neutral-700 text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-200 lg:hidden"
            aria-label={buttonLabel}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label={t('common.primaryNavigation')}
        hidden={!isMenuOpen}
        className="border-t border-neutral-800 px-4 py-3 lg:hidden sm:px-6"
      >
        <NavigationLinks onNavigate={() => setIsMenuOpen(false)} />
      </nav>
    </header>
  );
}
