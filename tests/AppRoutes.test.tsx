import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { MemoryRouter, useLocation } from 'react-router';
import { AppRoutes } from '../src/App';
import i18n from '../src/i18n';

const sectionPaths = [
  ['/about', 'about', 'About'],
  ['/education', 'education', 'Education'],
  ['/experience', 'experience', 'Experience'],
  ['/skills', 'skills', 'Skills'],
  ['/projects', 'projects', 'Projects'],
  ['/achievements', 'achievements', 'Achievements'],
  ['/beyond-coding', 'beyond-coding', 'Beyond Coding'],
  ['/contact', 'contact', 'Contact'],
] as const;

function RouterLocation() {
  const location = useLocation();
  return <output data-testid="router-location">{`${location.pathname}${location.hash}`}</output>;
}

function renderApp(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <RouterLocation />
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('one-page portfolio navigation', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    window.history.replaceState({}, '', '/');
  });

  beforeEach(async () => {
    localStorage.clear();
    await i18n.changeLanguage('en');
    document.documentElement.lang = 'en';
  });

  it('renders the home section at /', () => {
    renderApp('/');

    expect(screen.getByRole('heading', { level: 1, name: 'Yerbatyr Nursultan' })).toBeVisible();
    expect(document.getElementById('home')).toBeInTheDocument();
  });

  it.each(sectionPaths)('redirects %s to the %s section in the one-page portfolio', async (path, sectionId, title) => {
    renderApp(path);

    expect(await screen.findByTestId('router-location')).toHaveTextContent(`/#${sectionId}`);
    expect(within(document.getElementById(sectionId) as HTMLElement).getByRole('heading', { level: 2, name: title })).toBeVisible();
  });

  it('sets a non-duplicated portfolio title and description on a section deep link', async () => {
    renderApp('/education');

    await waitFor(() => expect(document.title).toBe('Home | Yerbatyr Nursultan'));
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Yerbatyr Nursultan — Software Engineering student at KBTU.',
    );
  });

  it('renders a not-found section for an unknown path', () => {
    renderApp('/missing');

    expect(screen.getByRole('heading', { level: 2, name: 'Page not found' })).toBeVisible();
  });

  it('provides section links with matching targets in primary navigation', () => {
    renderApp('/');

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    const projectsLink = within(navigation).getByRole('link', { name: 'Projects' });
    expect(projectsLink).toHaveAttribute('href', '#projects');
    expect(document.getElementById('projects')).toBeInTheDocument();
  });

  it('disables route movement for reduced motion', () => {
    const media = {
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    } as unknown as MediaQueryList;
    vi.stubGlobal('matchMedia', vi.fn(() => media));
    renderApp('/about');

    expect(document.querySelector('[data-route-entry]')).toHaveAttribute('data-motion', 'reduced');
    const styles = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');
    expect(styles).toContain('.route-entry[data-motion="reduced"]');
    expect(styles).toMatch(/\.route-entry\[data-motion="reduced"\]\s*\{[^}]*animation:\s*none/);
  });

  it('changes the page language and persists the selection on a section deep link', async () => {
    const user = userEvent.setup();
    renderApp('/about');

    await user.selectOptions(screen.getByRole('combobox', { name: 'Language' }), 'ru');

    expect(await screen.findByRole('heading', { level: 2, name: 'Обо мне' })).toBeVisible();
    expect(localStorage.getItem('portfolio-language')).toBe('ru');
    await waitFor(() => expect(document.documentElement).toHaveAttribute('lang', 'ru'));
    expect(document.title).toBe('Главная | Ербатыр Нурсултан');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain('KBTU');
  });

  it('keeps the exact approved footer signature in every locale', async () => {
    const user = userEvent.setup();
    renderApp('/');

    const languageSelect = screen.getByRole('combobox', { name: 'Language' });
    for (const language of ['en', 'ru', 'kk', 'zh-CN']) {
      await user.selectOptions(languageSelect, language);
      expect(screen.getByText('Built with code, coffee & a little bit of football. YNWA.')).toBeVisible();
    }
  });

  it('moves focus to the skip link first and keeps section links available', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.tab();
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveFocus();
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(navigation).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects');
  });
});
