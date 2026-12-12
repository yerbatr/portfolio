import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../src/App';
import i18n from '../src/i18n';

function renderPortfolio(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('portfolio content and interactions', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    window.history.replaceState({}, '', '/');
  });

  beforeEach(async () => {
    localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('shows the supplied identity, role, introduction, and one-page actions', () => {
    renderPortfolio();

    expect(screen.getByRole('heading', { level: 1, name: 'Yerbatyr Nursultan' })).toBeVisible();
    expect(screen.getByText('Software Engineering student at KBTU.')).toBeVisible();
    expect(screen.getByText('My projects include a room-availability app and a PostgreSQL API.')).toBeVisible();
    expect(screen.getByText('I make it happen.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#projects');
    expect(screen.getAllByRole('link', { name: 'Contact' }).some((link) => link.getAttribute('href') === '#contact')).toBe(true);
  });

  it('keeps the Hero Letter Glitch and excludes Hero ASCII artwork', () => {
    renderPortfolio();

    const hero = document.getElementById('home');
    expect(within(hero as HTMLElement).getByRole('heading', { level: 1, name: 'Yerbatyr Nursultan' })).toBeVisible();
    expect(hero?.querySelector('[data-letter-glitch]')).toHaveAttribute('aria-hidden', 'true');
    expect(hero?.querySelector('[data-ascii-accent="hero"]')).not.toBeInTheDocument();
  });

  it('adds a decorative ASCII marker to section headings', () => {
    renderPortfolio();

    const about = document.getElementById('about');
    const marker = about?.querySelector('[data-ascii-accent="section"]');
    expect(marker).toHaveAttribute('aria-hidden', 'true');
    expect(marker?.textContent?.trim().length).toBeGreaterThan(0);
    expect(within(about as HTMLElement).getByRole('heading', { level: 2, name: 'About' })).toBeVisible();
  });

  it('keeps reveal content visible when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    renderPortfolio();

    expect(screen.getByText('Smart Campus Room Availability Checker')).toBeVisible();
    expect(document.querySelector('[data-reveal]')).toHaveAttribute('data-revealed', 'true');
  });

  it('reveals project cards once they intersect the viewport', () => {
    const instances: Array<{
      callback: IntersectionObserverCallback;
      observe: ReturnType<typeof vi.fn>;
      disconnect: ReturnType<typeof vi.fn>;
      observed: Element[];
    }> = [];
    class TestIntersectionObserver {
      observed: Element[] = [];
      observe = vi.fn((element: Element) => this.observed.push(element));
      disconnect = vi.fn();
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      readonly root = null;
      readonly rootMargin = '0px';
      readonly thresholds = [];

      constructor(callback: IntersectionObserverCallback) {
        instances.push({ callback, observe: this.observe, disconnect: this.disconnect, observed: this.observed });
      }
    }
    vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
    renderPortfolio();
    const firstReveal = document.querySelector('#projects [data-reveal]');
    const projectObserver = instances.find((instance) => instance.observed.includes(firstReveal as Element));

    expect(firstReveal).toHaveAttribute('data-revealed', 'false');
    expect(projectObserver?.observe).toHaveBeenCalledOnce();
    act(() => projectObserver?.callback([{ isIntersecting: true, target: firstReveal } as IntersectionObserverEntry], {} as IntersectionObserver));

    expect(firstReveal).toHaveAttribute('data-revealed', 'true');
    expect(projectObserver?.disconnect).toHaveBeenCalledOnce();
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
    const observed: Element[] = [];
    vi.stubGlobal('matchMedia', vi.fn(() => media));
    class TestIntersectionObserver {
      observe = vi.fn((element: Element) => observed.push(element));
      disconnect = vi.fn();
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      readonly root = null;
      readonly rootMargin = '0px';
      readonly thresholds = [];
    }
    vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
    renderPortfolio();

    expect(document.querySelector('[data-reveal]')).toHaveAttribute('data-revealed', 'true');
    expect(observed.some((element) => element.hasAttribute('data-reveal'))).toBe(false);
  });

  it('marks project and skill cards for hover, focus, and pressed feedback', () => {
    renderPortfolio();
    expect(document.querySelector('#projects .interactive-card')).toBeInTheDocument();
    expect(document.querySelector('#skills .interactive-card')).toBeInTheDocument();

    const styles = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');
    expect(styles).toContain('.interactive-card:hover');
    expect(styles).toContain('.interactive-card:focus-within');
    expect(styles).toContain('.interactive-card a:active');
  });

  it('uses the contrast-safe muted text color for the small home eyebrow', () => {
    renderPortfolio();

    expect(screen.getByText('Software Engineering · KBTU')).toHaveClass('text-neutral-400');
  });

  it('shows verified education details without placeholder claims', () => {
    renderPortfolio();

    expect(screen.getByText('Kazakh-British Technical University (KBTU)')).toBeVisible();
    expect(screen.getByText('Computer Systems and Software')).toBeVisible();
    expect(screen.getByText('2024–2028')).toBeVisible();
    expect(screen.getByText('Ziyatker Specialized School-Lyceum, Atyrau')).toBeVisible();
    expect(screen.queryByText(/Completed subjects and future study plans require verification/)).not.toBeInTheDocument();
  });

  it('shows only the two supplied work entries', () => {
    renderPortfolio();

    expect(screen.getByText('MIA EDUCATION')).toBeVisible();
    expect(screen.getByText('Mathematics and Informatics Teacher')).toBeVisible();
    expect(screen.getByText('September 2026 – Present')).toBeVisible();
    expect(screen.getByText('JUZ40 EDTECH')).toBeVisible();
    expect(screen.getByText('Curator')).toBeVisible();
    expect(screen.getByText('February 2025 – May 2025')).toBeVisible();
    expect(screen.queryByText(/Huawei ICT Competition/)).not.toBeInTheDocument();
  });

  it('renders supplied skill names without proficiency ratings', () => {
    renderPortfolio();

    const skills = document.getElementById('skills') as HTMLElement;
    for (const skill of ['Python', 'SQL', 'Bash', 'Java', 'FastAPI', 'PostgreSQL', 'Docker Compose', 'Ansible', 'Nomad', 'Consul', 'Vault', 'Traefik', 'Nginx', 'Pandas', 'NumPy', 'Scikit-learn', 'GitLab']) {
      expect(within(skills).getByText(skill)).toBeVisible();
    }
    expect(screen.queryByText(/\d+%/)).not.toBeInTheDocument();
  });

  it('links only the two repository-audited projects with safe link attributes', () => {
    renderPortfolio();
    const projectSection = document.getElementById('projects') as HTMLElement;
    const repositoryLinks = within(projectSection).getAllByRole('link', { name: /^View repository:/ });

    expect(repositoryLinks).toHaveLength(2);
    expect(within(projectSection).getByText('Smart Campus Room Availability Checker')).toBeVisible();
    expect(within(projectSection).getByText(/fictional room schedules/)).toBeVisible();
    expect(within(projectSection).getByText('PostgreSQL API with blue-green deployment')).toBeVisible();
    expect(within(projectSection).queryByText(/Student Performance Prediction|Campus Marketplace/)).not.toBeInTheDocument();

    expect(repositoryLinks[0]).toHaveAttribute('href', 'https://github.com/yerbatr/room-availability-checker');
    expect(repositoryLinks[1]).toHaveAttribute('href', 'https://gitlab.com/yerbatr/devops-assignments/-/tree/main/assignment-3');
    for (const link of repositoryLinks) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('does not expose the held projects in home copy or terminal output', async () => {
    const user = userEvent.setup();
    renderPortfolio();

    expect(screen.queryByText(/Campus Marketplace|Student Performance Prediction/)).not.toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'Enter a command' }), 'projects{Enter}');
    const history = screen.getByRole('log', { name: 'Terminal history' });
    expect(history).toHaveTextContent('Smart Campus Room Availability Checker');
    expect(history).toHaveTextContent('PostgreSQL API with blue-green deployment');
    expect(history).not.toHaveTextContent(/Campus Marketplace|Student Performance Prediction/);
  });

  it('renders local technology icons only when their SVG files exist', () => {
    renderPortfolio();

    const icons = Array.from(document.querySelectorAll<HTMLImageElement>('.technology-mark'));
    expect(icons.length).toBeGreaterThan(0);
    for (const icon of icons) {
      const source = icon.getAttribute('src');
      expect(source).toMatch(/^\/tech-icons\/[\w-]+\.svg$/);
      expect(existsSync(resolve(process.cwd(), 'public', source!.slice(1)))).toBe(true);
    }
  });

  it('keeps dark-surface contrast high for technology SVG marks at rest and on hover', () => {
    const relativeLuminance = (hex: string) => {
      const clean = hex.replace('#', '');
      const [r, g, b] = [0, 2, 4].map((offset) => {
        const channel = Number.parseInt(clean.slice(offset, offset + 2), 16) / 255;
        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const contrastRatio = (foreground: string, background: string) => {
      const l1 = relativeLuminance(foreground);
      const l2 = relativeLuminance(background);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };

    const iconsDirectory = resolve(process.cwd(), 'public', 'tech-icons');
    const svgFiles = readdirSync(iconsDirectory).filter((file) => file.endsWith('.svg'));
    expect(svgFiles.length).toBeGreaterThan(0);

    for (const file of svgFiles) {
      const markup = readFileSync(resolve(iconsDirectory, file), 'utf8');
      const fill = markup.match(/fill="(#[0-9a-fA-F]{6})"/)?.[1];
      expect(fill, `${file} must specify an explicit 6-digit hex fill`).toBeDefined();
      expect(contrastRatio(fill!, '#171717'), `${file} (${fill}) contrast on #171717`).toBeGreaterThanOrEqual(4.5);
    }

    const styles = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');
    expect(styles).toMatch(/\.technology-mark\s*\{[^}]*brightness\(0\)\s+invert\(1\)/);
    expect(styles).toMatch(/a:hover\s+\.technology-mark/);
  });

  it('keeps unverified achievements out of the public page', () => {
    renderPortfolio();

    expect(screen.getByText('No competition results or awards are listed.')).toBeVisible();
    expect(screen.queryByText(/ICPC|Olympiad|Huawei/)).not.toBeInTheDocument();
  });

  it('includes the supplied interests and Liverpool FC in Beyond Coding', () => {
    renderPortfolio();

    for (const interest of ['Travel & Exploration', 'Drawing & Creativity', 'Music', 'People & Cultures', 'Liverpool FC']) {
      expect(screen.getByText(interest)).toBeVisible();
    }
  });

  it('shows supplied contact methods without a fake form', () => {
    renderPortfolio();

    expect(screen.getByRole('link', { name: 'erbatyrnursultan@gmail.com' })).toHaveAttribute('href', 'mailto:erbatyrnursultan@gmail.com');
    expect(screen.getByText('y_nursultan@kbtu.kz')).toBeVisible();
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/yerbatr');
    expect(screen.getByRole('link', { name: 'GitLab' })).toHaveAttribute('href', 'https://gitlab.com/yerbatr');
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/yerbatyr-nursultan-5995b0326/');
    expect(screen.queryByRole('form', { name: /contact/i })).not.toBeInTheDocument();
  });

  it('keeps the exact tagline unchanged across locales and out of translation resources', async () => {
    const user = userEvent.setup();
    renderPortfolio();
    const language = screen.getByRole('combobox', { name: 'Language' });
    expect(i18n.exists('home.tagline')).toBe(false);
    expect(i18n.exists('footer.signature')).toBe(false);

    for (const locale of ['en', 'ru', 'kk', 'zh-CN']) {
      await user.selectOptions(language, locale);
      expect(await screen.findByText('I make it happen.', { selector: '.sr-only' })).toBeVisible();
    }
  });

  it('shows an accessible terminal on the home section', () => {
    renderPortfolio();

    expect(screen.getByRole('region', { name: 'Interactive terminal' })).toBeVisible();
    expect(screen.getByRole('textbox', { name: 'Enter a command' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Run command' })).toBeVisible();
  });

  it('keeps one portfolio page title when entering a section deep link', async () => {
    renderPortfolio('/contact');
    await waitFor(() => expect(document.title).toBe('Home | Yerbatyr Nursultan'));
    expect(document.getElementById('contact')).toBeInTheDocument();
  });
});
