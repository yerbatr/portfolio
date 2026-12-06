import { useState } from 'react';
import { Copy } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function CopyEmailButton({ email }: { email: string }) {
  const { t } = useTranslation();
  const [result, setResult] = useState<'copied' | 'failed' | null>(null);

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(email);
      setResult('copied');
    } catch {
      setResult('failed');
    }
  }

  return (
    <div>
      <button type="button" onClick={() => void copyEmail()} className="inline-flex min-h-10 items-center gap-2 rounded border border-neutral-700 px-3 text-sm text-neutral-200 hover:border-neutral-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-200">
        <Copy aria-hidden="true" size={15} />{t('common.copyEmail')}
      </button>
      <p role="status" aria-live="polite" className="mt-2 min-h-5 text-sm text-neutral-400">{result ? t(result === 'copied' ? 'common.copied' : 'common.copyFailed') : ''}</p>
    </div>
  );
}
