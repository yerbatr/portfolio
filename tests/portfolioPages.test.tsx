import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../src/App';
import i18n from '../src/i18n';

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('portfolio page content', () => {
  afterEach(cleanup);
  beforeEach(async () => {
    localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('shows the provided identity, role, introduction, and home actions', () => {
    renderRoute('/');

    expect(screen.getByRole('heading', { level: 1, name: 'Yerbatyr Nursultan' })).toBeVisible();
    expect(screen.getByText('Software Engineering student at KBTU.')).toBeVisible();
    expect(screen.getByText('Interested in software development, problem-solving, and building things that work.')).toBeVisible();
    expect(screen.getByText('I make it happen.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '/projects');
    expect(screen.getAllByRole('link', { name: 'Contact' }).some((link) => link.getAttribute('href') === '/contact')).toBe(true);
  });

  it('shows a decorative ASCII terminal illustration without changing the home copy', () => {
    renderRoute('/');

    const illustration = document.querySelector('[data-ascii-accent="hero"]');
    expect(illustration).toHaveAttribute('aria-hidden', 'true');
    expect(illustration?.textContent).toContain('+');
    expect(screen.getByText('I make it happen.')).toBeVisible();
  });

  it('adds a decorative ASCII marker to shared inner-page headings', () => {
    renderRoute('/about');

    const marker = document.querySelector('[data-ascii-accent="section"]');
    expect(marker).toHaveAttribute('aria-hidden', 'true');
    expect(marker?.textContent?.trim().length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { level: 1, name: 'About' })).toBeVisible();
  });

  it('keeps reveal content visible when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    renderRoute('/projects');

    expect(screen.getByText('Smart Campus Room Availability Checker')).toBeVisible();
    expect(document.querySelector('[data-reveal]')).toHaveAttribute('data-revealed', 'true');
  });

  it('reveals project cards once they intersect the viewport', () => {
    const instances: Array<{
      callback: IntersectionObserverCallback;
      observe: ReturnType<typeof vi.fn>;
      disconnect: ReturnType<typeof vi.fn>;
    }> = [];
    class TestIntersectionObserver {
      observe = vi.fn();
      disconnect = vi.fn();
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      readonly root = null;
      readonly rootMargin = '0px';
      readonly thresholds = [];

      constructor(callback: IntersectionObserverCallback) {
        instances.push({ callback, observe: this.observe, disconnect: this.disconnect });
      }
    }
    vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
    renderRoute('/projects');
    const firstReveal = document.querySelector('[data-reveal]');

    expect(firstReveal).toHaveAttribute('data-revealed', 'false');
    expect(instances[0]?.observe).toHaveBeenCalledOnce();
    act(() => instances[0]?.callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));

    expect(firstReveal).toHaveAttribute('data-revealed', 'true');
    expect(instances[0]?.disconnect).toHaveBeenCalledOnce();
  });

  it('shows reveal content immediately when reduced motion is preferred', () => {
    const media = {
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    } as unknown as MediaQueryList;
    const observe = vi.fn();
    vi.stubGlobal('matchMedia', vi.fn(() => media));
    class TestIntersectionObserver {
      observe = observe;
      disconnect = vi.fn();
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      readonly root = null;
      readonly rootMargin = '0px';
      readonly thresholds = [];
    }
    vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
    renderRoute('/projects');

    expect(document.querySelector('[data-reveal]')).toHaveAttribute('data-revealed', 'true');
    expect(observe).not.toHaveBeenCalled();
  });

  it('marks project and skill cards for hover, focus, and pressed feedback', () => {
    renderRoute('/projects');
    expect(document.querySelector('.interactive-card')).toBeInTheDocument();
    cleanup();
    renderRoute('/skills');
    expect(document.querySelector('.interactive-card')).toBeInTheDocument();

    const styles = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');
    expect(styles).toContain('.interactive-card:hover');
    expect(styles).toContain('.interactive-card:focus-within');
    expect(styles).toContain('.interactive-card a:active');
  });

  it('uses the contrast-safe muted text color for the small home eyebrow', () => {
    renderRoute('/');

    expect(screen.getByText('Software Engineering · KBTU')).toHaveClass('text-neutral-400');
  });

  it('shows the verified university, major, study period, and previous school', () => {
    renderRoute('/education');

    expect(screen.getByText('Kazakh-British Technical University (KBTU)')).toBeVisible();
    expect(screen.getByText('Computer Systems and Software')).toBeVisible();
    expect(screen.getByText('2024–2028')).toBeVisible();
    expect(screen.getByText('Ziyatker Specialized School-Lyceum, Atyrau')).toBeVisible();
    expect(screen.getByText(/Completed subjects and future study plans/)).toBeVisible();
  });

  it('shows only the two verified work entries', () => {
    renderRoute('/experience');

    expect(screen.getByText('MIA EDUCATION')).toBeVisible();
    expect(screen.getByText('Mathematics and Informatics Teacher')).toBeVisible();
    expect(screen.getByText('September 2026 – Present')).toBeVisible();
    expect(screen.getByText('JUZ40 EDTECH')).toBeVisible();
    expect(screen.getByText('Curator')).toBeVisible();
    expect(screen.getByText('February 2025 – May 2025')).toBeVisible();
    expect(screen.queryByText(/Huawei ICT Competition/)).not.toBeInTheDocument();
  });

  it('renders all supplied skill names without proficiency ratings', () => {
    renderRoute('/skills');

    for (const skill of ['Python', 'SQL', 'Bash', 'Java', 'FastAPI', 'PostgreSQL', 'Docker Compose', 'Ansible', 'Nomad', 'Consul', 'Vault', 'Traefik', 'Nginx', 'Pandas', 'NumPy', 'Scikit-learn', 'GitLab']) {
      expect(screen.getByText(skill)).toBeVisible();
    }
    expect(screen.queryByText(/\d+%/)).not.toBeInTheDocument();
  });

  it('shows only audited project links with safe external-link attributes', () => {
    renderRoute('/projects');

    expect(screen.getByText('Smart Campus Room Availability Checker')).toBeVisible();
    expect(screen.getByText(/fictional room schedules/)).toBeVisible();
    expect(screen.getByText('PostgreSQL API with blue-green deployment')).toBeVisible();
    expect(screen.queryByText(/Student Performance Prediction/)).not.toBeInTheDocument();

    const roomRepository = screen.getByRole('link', { name: 'View repository: Smart Campus Room Availability Checker' });
    const apiRepository = screen.getByRole('link', { name: 'View repository: PostgreSQL API with blue-green deployment' });
    expect(roomRepository).toHaveAttribute('href', 'https://github.com/yerbatr/room-availability-checker');
    expect(apiRepository).toHaveAttribute('href', 'https://gitlab.com/yerbatr/devops-assignments/-/tree/main/assignment-3');
    for (const link of [roomRepository, apiRepository]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('keeps unverified achievements out of the public page', () => {
    renderRoute('/achievements');

    expect(screen.getByText('No achievement entries are published until details are verified.')).toBeVisible();
    expect(screen.queryByText(/ICPC|Olympiad|Huawei/)).not.toBeInTheDocument();
  });

  it('includes the supplied interests and Liverpool FC in Beyond Coding', () => {
    renderRoute('/beyond-coding');

    for (const interest of ['Travel & Exploration', 'Drawing & Creativity', 'Music', 'People & Cultures', 'Liverpool FC']) {
      expect(screen.getByText(interest)).toBeVisible();
    }
  });

  it('shows both supplied email addresses and professional links without a fake form', () => {
    renderRoute('/contact');

    expect(screen.getByRole('link', { name: 'erbatyrnursultan@gmail.com' })).toHaveAttribute('href', 'mailto:erbatyrnursultan@gmail.com');
    expect(screen.getByText('y_nursultan@kbtu.kz')).toBeVisible();
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/yerbatr');
    expect(screen.getByRole('link', { name: 'GitLab' })).toHaveAttribute('href', 'https://gitlab.com/yerbatr');
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/yerbatyr-nursultan-5995b0326/');
    expect(screen.queryByRole('form', { name: /contact/i })).not.toBeInTheDocument();
  });

  it('keeps the exact tagline unchanged across locales and out of translation resources', async () => {
    const user = userEvent.setup();
    renderRoute('/');
    const language = screen.getByRole('combobox', { name: 'Language' });
    expect(i18n.exists('home.tagline')).toBe(false);
    expect(i18n.exists('footer.signature')).toBe(false);

    for (const locale of ['en', 'ru', 'kk', 'zh-CN']) {
      await user.selectOptions(language, locale);
      expect(await screen.findByText('I make it happen.', { selector: '.sr-only' })).toBeVisible();
    }
  });
  it('shows an accessible terminal on the home page', () => {
    renderRoute('/');

    expect(screen.getByRole('region', { name: 'Interactive terminal' })).toBeVisible();
    expect(screen.getByRole('textbox', { name: 'Enter a command' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Run command' })).toBeVisible();
  });

  it('updates the document title when navigating to contact', async () => {
    renderRoute('/contact');
    await waitFor(() => expect(document.title).toBe('Contact | Yerbatyr Nursultan'));
  });
});
