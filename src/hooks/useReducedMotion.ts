import { useEffect, useState } from 'react';

const motionQuery = '(prefers-reduced-motion: reduce)';

function getPreference(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.(motionQuery).matches === true;
}

export function useReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(getPreference);

  useEffect(() => {
    const media = window.matchMedia?.(motionQuery);
    if (!media) return;

    const update = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }

    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  return reducedMotion;
}
