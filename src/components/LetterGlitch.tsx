import ReactBitsLetterGlitch from './vendor/LetterGlitch';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function LetterGlitch() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      data-letter-glitch
      data-motion={reducedMotion ? 'reduced' : 'full'}
      data-intro={reducedMotion ? 'false' : 'true'}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-90 before:absolute before:inset-0 before:z-10 before:bg-gradient-to-r before:from-neutral-950/85 before:via-neutral-950/35 before:to-neutral-950/5"
    >
      <ReactBitsLetterGlitch
        key={reducedMotion ? 'reduced' : 'animated'}
        className="h-full w-full"
        glitchColors={['#f5faff', '#7dd3fc', '#c4b5fd', '#a3a3a3']}
        baseColor="#d4d4d4"
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
        fontSize={15}
        spacing={0.72}
        density={0.32}
        baseOpacity={0.14}
        glitchAmount={0.34}
        speed={0.6}
        smooth
        interactive={!reducedMotion}
        cursorRadius={165}
        clickEffect="tear"
        flow={0.12}
        edgeFade={0.08}
        centerFade={0.3}
        intro={!reducedMotion}
        dpr={1.5}
      />
    </div>
  );
}
