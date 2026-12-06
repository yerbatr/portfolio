import { useLayoutEffect, useRef, useState, type FormEvent, type UIEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { portfolioData } from '../data/portfolio';
import { resolveTerminalCommand, supportedTerminalCommands, type ResolvedTerminalCommand } from '../data/terminal';

type Entry = { command: string; resultKey: Exclude<ResolvedTerminalCommand, 'clear'> };

const sectionLabelKeys = [
  'navigation.home',
  'navigation.about',
  'navigation.education',
  'navigation.experience',
  'navigation.skills',
  'navigation.projects',
  'navigation.achievements',
  'navigation.beyondCoding',
  'navigation.contact',
] as const;

export function InteractiveTerminal() {
  const { t } = useTranslation();
  const [command, setCommand] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);

  useLayoutEffect(() => {
    const log = logRef.current;
    if (log && stickToBottom.current) log.scrollTop = log.scrollHeight;
  }, [entries]);

  function trackLogScroll(event: UIEvent<HTMLDivElement>) {
    const log = event.currentTarget;
    stickToBottom.current = log.scrollHeight - log.scrollTop - log.clientHeight < 24;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = command.trim();
    if (!input) return;
    const resolved = resolveTerminalCommand(input);
    setCommand('');
    stickToBottom.current = true;
    if (resolved === 'clear') {
      setEntries([]);
      return;
    }
    setEntries((current) => [...current, { command: input, resultKey: resolved }]);
  }

  function getOutput(resultKey: Exclude<ResolvedTerminalCommand, 'clear'>): string {
    if (resultKey === 'help') {
      return `${t('terminal.help')}\n${supportedTerminalCommands.map((name) => `${name.padEnd(14)} ${t(`terminal.commandDescriptions.${name}`)}`).join('\n')}`;
    }
    if (resultKey === 'skills') {
      return portfolioData.skillGroups.map((group) => `${t(group.titleKey)}: ${group.items.join(', ')}`).join('\n');
    }
    if (resultKey === 'projects') return portfolioData.projects.map((project) => project.name).join('\n');
    if (resultKey === 'education') {
      return `${portfolioData.identity.university} — ${t('education.major')}, ${portfolioData.identity.studyPeriod}`;
    }
    if (resultKey === 'contact') return `${t('common.email')}: ${portfolioData.identity.email}`;
    if (resultKey === 'repositories') {
      return portfolioData.projects.map((project) => `${project.name}: ${project.repository}`).join('\n');
    }
    if (resultKey === 'sections') return sectionLabelKeys.map((key) => t(key)).join('\n');
    return t(`terminal.${resultKey}`);
  }

  return (
    <section aria-label={t('common.terminal')} className="mt-12 max-w-3xl overflow-hidden rounded-lg border border-neutral-800 bg-[#0c0c0c] font-mono text-sm shadow-2xl shadow-black/20">
      <div className="terminal-window-header flex items-center gap-2 border-b border-neutral-800 px-4 py-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-neutral-700" /><span className="size-2 rounded-full bg-neutral-600" /><span className="size-2 rounded-full bg-neutral-500" />
        <span className="ml-2 text-xs text-neutral-400">{t('terminal.windowTitle')}</span>
        <span aria-hidden="true" className="terminal-ready-indicator ml-auto size-1.5 rounded-full bg-neutral-500" />
      </div>
      <div
        ref={logRef}
        onScroll={trackLogScroll}
        role="log"
        aria-label={t('terminal.commandHistory')}
        aria-live="polite"
        aria-relevant="additions"
        className="terminal-log max-h-64 space-y-3 overflow-y-auto px-4 py-4"
      >
        {entries.length === 0 && <p className="text-neutral-500">{t('terminal.initialHint')}</p>}
        {entries.map((entry, index) => <div key={`${index}-${entry.command}`}>
          <p className="terminal-command-echo text-neutral-400"><span className="text-accent">{t('terminal.prompt')}</span> {entry.command}</p>
          <p className="terminal-output mt-1 whitespace-pre-wrap text-neutral-300">{getOutput(entry.resultKey)}</p>
        </div>)}
      </div>
      <form onSubmit={submit} className="terminal-command-form flex items-center gap-3 border-t border-neutral-800 px-4 py-3">
        <div className="terminal-command-field flex min-w-0 flex-1 items-center gap-2">
          <label htmlFor="terminal-command" className="shrink-0 text-accent">{t('terminal.prompt')}</label>
          <span aria-hidden="true" data-terminal-cursor className="terminal-cursor" />
          <input id="terminal-command" aria-label={t('common.enterCommand')} value={command} onChange={(event) => setCommand(event.target.value)} autoComplete="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent text-neutral-100 outline-none placeholder:text-neutral-600 focus-visible:ring-1 focus-visible:ring-accent/60" />
        </div>
        <button type="submit" className="shrink-0 rounded border border-neutral-800 px-2 py-1 text-xs text-neutral-400 transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2">{t('common.runCommand')}</button>
      </form>
    </section>
  );
}
