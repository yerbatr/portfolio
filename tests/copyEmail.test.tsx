import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CopyEmailButton } from '../src/components/CopyEmailButton';
import i18n from '../src/i18n';

describe('Copy Email action', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('copies the provided email and announces success', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    render(<CopyEmailButton email="erbatyrnursultan@gmail.com" />);

    await user.click(screen.getByRole('button', { name: 'Copy email' }));

    expect(writeText).toHaveBeenCalledWith('erbatyrnursultan@gmail.com');
    expect(await screen.findByText('Email copied.')).toBeVisible();
  });

  it('reports clipboard failure while leaving the email usable', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockRejectedValue(new Error('Clipboard unavailable'));
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    render(<CopyEmailButton email="erbatyrnursultan@gmail.com" />);

    await user.click(screen.getByRole('button', { name: 'Copy email' }));

    expect(await screen.findByText('Email could not be copied. Please select it manually.')).toBeVisible();
  });
});
