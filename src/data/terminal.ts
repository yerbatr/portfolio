export const supportedTerminalCommands = [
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
  'repositories',
  'sections',
] as const;

export type TerminalCommand = (typeof supportedTerminalCommands)[number];
export type ResolvedTerminalCommand = TerminalCommand | 'unknown';

const supportedCommandSet: ReadonlySet<string> = new Set(supportedTerminalCommands);

export function resolveTerminalCommand(input: string): ResolvedTerminalCommand {
  const command = input.trim().toLowerCase();
  return supportedCommandSet.has(command) ? (command as TerminalCommand) : 'unknown';
}
