import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const globalStyles = readFileSync(join(process.cwd(), 'src', 'styles.css'), 'utf8');

describe('foundation accessibility styles', () => {
  it('reduces scrolling, transitions, and animations when reduced motion is preferred', () => {
    expect(globalStyles).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
    expect(globalStyles).toMatch(/scroll-behavior:\s*auto/);
    expect(globalStyles).toMatch(/animation-duration:\s*0\.01ms/);
    expect(globalStyles).toMatch(/transition-duration:\s*0\.01ms/);
  });
});
