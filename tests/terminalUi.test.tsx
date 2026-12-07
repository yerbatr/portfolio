import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../src/App';
import i18n from '../src/i18n';

const styles = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');

function renderHome() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

async function submitCommand(command: string) {
  const user = userEvent.setup();
  await user.type(screen.getByRole('textbox', { name: i18n.t('common.enterCommand') }), command);
  await user.click(screen.getByRole('button', { name: i18n.t('common.runCommand') }));
}

describe('interactive terminal', () => {
  afterEach(cleanup);
  beforeEach(async () => {
    localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('lists the documented commands, including football and ynwa', async () => {
    renderHome();
    await submitCommand('help');

    expect(await screen.findByText(/help, whoami, about, skills, projects, education, contact, football, ynwa, clear/)).toBeVisible();
  });

  it('keeps the terminal prompt static and its shell labels localized in every locale', async () => {
    const user = userEvent.setup();
    renderHome();

    for (const locale of ['en', 'ru', 'kk', 'zh-CN']) {
      await user.selectOptions(screen.getByRole('combobox', { name: i18n.t('common.language') }), locale);

      expect(screen.getByRole('region', { name: i18n.t('common.terminal') })).toBeVisible();
      expect(screen.getByText(i18n.t('terminal.windowTitle'))).toBeVisible();
      expect(screen.getByText('yerbatyr@portfolio:~$', { exact: true })).toBeVisible();
    }
  });

  it('announces new output as a polite log and keeps focus in the command field', async () => {
    const user = userEvent.setup();
    renderHome();
    const input = screen.getByRole('textbox', { name: 'Enter a command' });
    await user.type(input, 'help{Enter}');

    const history = screen.getByRole('log', { name: 'Terminal history' });
    expect(history).toHaveAttribute('aria-live', 'polite');
    expect(history).toHaveAttribute('aria-relevant', 'additions');
    expect(history).toHaveTextContent('Available commands:');
    expect(input).toHaveFocus();
  });

  it('shows a decorative prompt cursor with a static reduced-motion treatment', () => {
    const { container } = renderHome();
    const cursor = container.querySelector('[data-terminal-cursor]');

    expect(cursor).toHaveAttribute('aria-hidden', 'true');
    expect(styles).toContain('@keyframes terminal-cursor-blink');
    expect(styles).toMatch(/prefers-reduced-motion:\s*reduce[\s\S]*?\.terminal-cursor\s*\{[^}]*animation:\s*none/s);
  });

  it('returns portfolio data for skills and projects', async () => {
    renderHome();
    await submitCommand('skills');

    const history = screen.getByRole('log', { name: 'Terminal history' });
    expect(await within(history).findByText(/Programming: Python, SQL, Bash, Java/)).toBeVisible();
    await submitCommand('projects');
    expect(history).toHaveTextContent('Smart Campus Room Availability Checker');
    expect(history).toHaveTextContent('PostgreSQL API with blue-green deployment');
  });

  it('submits a command with Enter', async () => {
    const user = userEvent.setup();
    renderHome();
    const input = screen.getByRole('textbox', { name: 'Enter a command' });
    await user.type(input, 'whoami{Enter}');

    expect(await within(screen.getByRole('log', { name: 'Terminal history' })).findByText(/Yerbatyr Nursultan/)).toBeVisible();
  });

  it('handles football and ynwa in every supported locale', async () => {
    const user = userEvent.setup();
    renderHome();
    const localeValues = ['en', 'ru', 'kk', 'zh-CN'];

    for (const locale of localeValues) {
      await user.selectOptions(screen.getByRole('combobox', { name: i18n.t('common.language') }), locale);
      await submitCommand('football');
      expect(await screen.findByText(i18n.t('terminal.football'))).toBeVisible();
      await submitCommand('ynwa');
      expect(await screen.findByText(i18n.t('terminal.ynwa'))).toBeVisible();
      await submitCommand('clear');
    }
  });

  it('returns a helpful response for an unrecognized command and clears the display', async () => {
    renderHome();
    await submitCommand('whoami && dir');
    expect(await screen.findByText(/Command not recognized/)).toBeVisible();
    await submitCommand('clear');
    expect(screen.queryByText(/Command not recognized/)).not.toBeInTheDocument();
  });
});
