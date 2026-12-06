import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function CopyEmailButton({ email }: { email: string }) {
  const { t } = useTranslation();
  const [result, setResult] = useState<'copied' | 'failed' | null>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
  }, []);

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(email);
      setResult('copied');
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setResult(null), 1800);
    } catch {
      setResult('failed');
    }
  }

  return (
    <div>
      <button type="button" onClick={() => void copyEmail()} className="inline-flex min-h-10 items-center gap-2 rounded border border-neutral-700 px-3 text-sm text-neutral-200 transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2">
        {result === 'copied' ? <Check aria-hidden="true" size={15} /> : <Copy aria-hidden="true" size={15} />}
        {t(result === 'copied' ? 'common.copyEmailDone' : 'common.copyEmail')}
      </button>
      <p role="status" aria-live="polite" className="mt-2 min-h-5 text-sm text-neutral-400">{result ? t(result === 'copied' ? 'common.copied' : 'common.copyFailed') : ''}</p>
    </div>
  );
}
