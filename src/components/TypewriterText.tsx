import { useEffect, useState } from 'react';

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
}

export function TypewriterText({ text }: { text: string }) {
  const [visibleLength, setVisibleLength] = useState(() => (prefersReducedMotion() ? text.length : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVisibleLength(text.length);
      return;
    }
    setVisibleLength(0);
    const timer = window.setInterval(() => {
      setVisibleLength((current) => {
        if (current >= text.length) {
          window.clearInterval(timer);
          return text.length;
        }
        return current + 1;
      });
    }, 75);
    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <span className="inline-grid">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="col-start-1 row-start-1 min-h-[1em]">
        {text.slice(0, visibleLength)}{visibleLength < text.length ? <span className="animate-pulse text-neutral-500">▍</span> : null}
      </span>
    </span>
  );
}
