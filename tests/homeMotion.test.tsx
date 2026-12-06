import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LetterGlitch } from '../src/components/LetterGlitch';
import { TypewriterText } from '../src/components/TypewriterText';

function matchMediaWith(reducedMotion: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const media = {
    matches: reducedMotion,
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => listeners.add(listener),
    removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => listeners.delete(listener),
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => true,
  } as unknown as MediaQueryList;
  return vi.fn(() => media);
}

describe('home animation preferences', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });


  it('shows the complete tagline immediately when reduced motion is preferred', () => {
    vi.stubGlobal('matchMedia', matchMediaWith(true));
    const { getByText } = render(<TypewriterText text="I make it happen." />);

    expect(getByText('I make it happen.', { selector: '.sr-only' })).toBeVisible();
    expect(getByText('I make it happen.', { selector: '[aria-hidden="true"]' })).toBeVisible();
  });

  it('keeps the glitch artwork static when reduced motion is preferred', () => {
    vi.stubGlobal('matchMedia', matchMediaWith(true));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null as never);
    const { container } = render(<LetterGlitch />);
    expect(container.querySelector('[data-letter-glitch]')).toHaveAttribute('data-motion', 'reduced');
    expect(container.querySelector('[data-letter-glitch]')).toHaveAttribute('data-intro', 'false');
  });

  it('renders the official decorative canvas full-bleed on mobile as well as desktop', () => {
    vi.stubGlobal('matchMedia', matchMediaWith(false));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null as never);
    const { container } = render(<LetterGlitch />);
    const canvas = container.querySelector('canvas');

    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('[data-letter-glitch]')).toHaveAttribute('data-motion', 'full');
    expect(container.querySelector('[data-letter-glitch]')).not.toHaveClass('hidden');
    expect(container.querySelector('[data-letter-glitch]')).toHaveClass('absolute', 'inset-0');
  });

  it('remounts the upstream effect when the reduced-motion preference changes', () => {
    const listeners = new Set<(event: MediaQueryListEvent) => void>();
    let matches = false;
    const media = {
      get matches() { return matches; },
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => listeners.add(listener),
      removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => listeners.delete(listener),
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => true,
    } as unknown as MediaQueryList;
    vi.stubGlobal('matchMedia', vi.fn(() => media));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null as never);
    const { container } = render(<LetterGlitch />);
    const firstCanvas = container.querySelector('canvas');

    expect(container.querySelector('[data-letter-glitch]')).toHaveAttribute('data-motion', 'full');
    matches = true;
    act(() => listeners.forEach((listener) => listener({ matches, media: media.media } as MediaQueryListEvent)));

    expect(container.querySelector('[data-letter-glitch]')).toHaveAttribute('data-motion', 'reduced');
    expect(container.querySelector('[data-letter-glitch]')).toHaveAttribute('data-intro', 'false');
    expect(container.querySelector('canvas')).not.toBe(firstCanvas);
  });

  it('keeps the canvas decorative and text-free', () => {
    vi.stubGlobal('matchMedia', matchMediaWith(false));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null as never);
    const { container } = render(<LetterGlitch />);

    expect(screen.queryByText(/[A-Z0-9{}<>]/)).not.toBeInTheDocument();
    expect(container.querySelector('[data-letter-glitch]')).toHaveAttribute('aria-hidden', 'true');
  });
});
