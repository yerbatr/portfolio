import { describe, expect, it } from 'vitest';
import { resolveTerminalCommand } from '../src/data/terminal';

describe('simulated terminal command parser', () => {
  it.each([
    'help',
    'whoami',
    'about',
    'skills',
    'projects',
    'education',
    'contact',
    'football',
    'ynwa',
    'clear',
  ])('accepts only the documented command: %s', (command) => {
    expect(resolveTerminalCommand(command)).toBe(command);
  });

  it('trims whitespace and ignores command casing', () => {
    expect(resolveTerminalCommand('  FOOTBALL  ')).toBe('football');
  });

  it.each(['rm -rf /', 'whoami && dir', 'help; cat package.json', 'sudo shutdown now'])
    ('treats shell-like input as an unknown command: %s', (input) => {
      expect(resolveTerminalCommand(input)).toBe('unknown');
    });
});
