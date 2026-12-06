import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { AppRoutes } from '../src/App';
import { MemoryRouter } from 'react-router';
import i18n from '../src/i18n';

const routeCases = [
  ['/', 'Yerbatyr Nursultan'],
  ['/about', 'About'],
  ['/education', 'Education'],
  ['/experience', 'Experience'],
  ['/skills', 'Skills'],
  ['/projects', 'Projects'],
  ['/achievements', 'Achievements'],
  ['/beyond-coding', 'Beyond Coding'],
  ['/contact', 'Contact'],
] as const;

describe('portfolio route shell', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  beforeEach(async () => {
    localStorage.clear();
    await i18n.changeLanguage('en');
    document.documentElement.lang = 'en';
  });

  it.each(routeCases)('renders the translated page title at %s', (path, title) => {
    window.history.replaceState({}, '', path);
    render(
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: title })).toBeVisible();
  });

  it('sets the browser page title and description for the active route', async () => {
    render(
      <MemoryRouter initialEntries={['/education']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    await waitFor(() => expect(document.title).toBe('Education | Yerbatyr Nursultan'));
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Yerbatyr Nursultan — Software Engineering student at KBTU.',
    );
  });

  it('renders a not-found page for an unknown path', () => {
    render(
      <MemoryRouter initialEntries={['/missing']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  });

  it('keys the route-entry surface by pathname during navigation', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/about']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    const aboutEntry = document.querySelector('[data-route-entry]');

    expect(aboutEntry).toHaveAttribute('data-route-path', '/about');
    await user.click(screen.getByRole('link', { name: 'Projects' }));
    const projectEntry = await screen.findByRole('heading', { level: 1, name: 'Projects' }).then(() => document.querySelector('[data-route-entry]'));

    expect(projectEntry).toHaveAttribute('data-route-path', '/projects');
    expect(projectEntry).not.toBe(aboutEntry);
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
    render(
      <MemoryRouter initialEntries={['/about']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(document.querySelector('[data-route-entry]')).toHaveAttribute('data-motion', 'reduced');
    const styles = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');
    expect(styles).toContain('.route-entry[data-motion="reduced"]');
    expect(styles).toMatch(/\.route-entry\[data-motion="reduced"\]\s*\{[^}]*animation:\s*none/);
  });

  it('changes the page language and persists the selection', async () => {
    const user = userEvent.setup();
    localStorage.clear();
    await i18n.changeLanguage('en');
    render(
      <MemoryRouter initialEntries={['/about']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    await user.selectOptions(screen.getByRole('combobox', { name: 'Language' }), 'ru');

    expect(await screen.findByRole('heading', { level: 1, name: 'Обо мне' })).toBeVisible();
    expect(localStorage.getItem('portfolio-language')).toBe('ru');
    await waitFor(() => expect(document.documentElement).toHaveAttribute('lang', 'ru'));
    await waitFor(() =>
      expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
        'content',
        'Ербатыр Нурсултан — студент направления Software Engineering в KBTU.',
      ),
    );
  });

  it('keeps the exact approved footer signature in every locale', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const languageSelect = screen.getByRole('combobox', { name: 'Language' });
    for (const language of ['en', 'ru', 'kk', 'zh-CN']) {
      await user.selectOptions(languageSelect, language);
      expect(screen.getByText('Built with code, coffee & a little bit of football. YNWA.')).toBeVisible();
    }
  });

  it('opens and closes the mobile navigation using its labeled button', async () => {
    const user = userEvent.setup();
    await i18n.changeLanguage('en');
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const menuButton = screen.getByRole('button', { name: 'Open menu' });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await user.click(menuButton);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('moves focus to the skip link first and navigates through the mobile menu', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    await user.tab();
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveFocus();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));

    const mobileNavigation = document.getElementById('mobile-navigation');
    expect(mobileNavigation).not.toBeNull();
    const projectsLink = within(mobileNavigation as HTMLElement).getByRole('link', { name: 'Projects' });
    await user.click(projectsLink);

    expect(await screen.findByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
  });
});
