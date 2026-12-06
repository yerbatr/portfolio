import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

function supportsIntersectionObserver(): boolean {
  return typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function';
}

export function Reveal({ children }: { children: ReactNode }) {
  const elementRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(() => reducedMotion || !supportsIntersectionObserver());

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }

    const element = elementRef.current;
    const Observer = window.IntersectionObserver;
    if (!element || typeof Observer !== 'function') {
      setRevealed(true);
      return;
    }

    const observer = new Observer((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={elementRef} data-reveal data-revealed={revealed ? 'true' : 'false'} className="reveal">
      {children}
    </div>
  );
}
