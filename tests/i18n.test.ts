import { describe, expect, it } from 'vitest';
import { getInitialLocale, resources } from '../src/i18n';

function keyPaths(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return [prefix];
  return Object.entries(value).flatMap(([key, child]) => keyPaths(child, prefix ? `${prefix}.${key}` : key));
}

describe('translation resources', () => {
  it('has the same keys in English, Russian, Kazakh, and Simplified Chinese', () => {
    const locales = Object.keys(resources);
    expect(locales).toEqual(['en', 'ru', 'kk', 'zh-CN']);
    const expected = keyPaths(resources.en.translation).sort();

    for (const locale of locales.slice(1)) {
      expect(keyPaths(resources[locale as keyof typeof resources].translation).sort()).toEqual(expected);
    }
  });

  it('defaults to English when no supported language is saved', () => {
    expect(getInitialLocale({ getItem: () => null })).toBe('en');
    expect(getInitialLocale({ getItem: () => 'fr' })).toBe('en');
    expect(getInitialLocale({ getItem: () => 'kk' })).toBe('kk');
  });
});
