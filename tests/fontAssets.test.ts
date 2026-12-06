import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const styles = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');
const fontFiles = [
  'src/assets/fonts/inter-latin.woff2',
  'src/assets/fonts/inter-cyrillic.woff2',
  'src/assets/fonts/inter-cyrillic-ext.woff2',
  'src/assets/fonts/jetbrains-mono-latin.woff2',
  'src/assets/fonts/jetbrains-mono-cyrillic.woff2',
  'src/assets/fonts/jetbrains-mono-cyrillic-ext.woff2',
];

describe('self-hosted typography', () => {
  it('declares local variable fonts with swap behavior and a CJK fallback', () => {
    expect(styles).toMatch(/font-family:\s*["']Inter["']/);
    expect(styles).toMatch(/font-family:\s*["']JetBrains Mono["']/);
    expect(styles).toContain('font-display: swap');
    expect(styles).toContain('Noto Sans SC');
    expect(styles).toContain('unicode-range');
    expect(styles).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  });

  it('includes non-empty local Latin and Cyrillic subsets with OFL notices', () => {
    for (const file of fontFiles) {
      expect(styles).toContain(file.split('/').at(-1));
      expect(statSync(resolve(process.cwd(), file)).size).toBeGreaterThan(1_000);
    }

    const interLicense = readFileSync(resolve(process.cwd(), 'src/assets/fonts/OFL-Inter.txt'), 'utf8');
    const jetBrainsLicense = readFileSync(resolve(process.cwd(), 'src/assets/fonts/OFL-JetBrains-Mono.txt'), 'utf8');
    expect(interLicense).toContain('SIL OPEN FONT LICENSE Version 1.1');
    expect(interLicense).toContain('The Inter Project Authors');
    expect(jetBrainsLicense).toContain('SIL OPEN FONT LICENSE Version 1.1');
    expect(jetBrainsLicense).toContain('The JetBrains Mono Project Authors');
  });
});
