# Stage 4.5 — Visual Polish and Design Audit

**Date:** 2026-12-06  
**Status:** Approved for implementation after source clarification (2026-12-06)  
**Scope:** Visual and interaction refinement of the existing nine-route portfolio. Deployment is excluded.

## Intent

Bring the existing portfolio closer to the approved premium monochrome direction. The owner has reviewed the current browser view and selected the official React Bits TypeScript + Tailwind Letter Glitch source for the hero. Preserve the existing content and architecture while making the hero, terminal, shared page framing, and motion feel intentionally designed across desktop, mobile, and all four locales.

## Goals

- Replace the current 110-span timed character grid with the official, animated React Bits Letter Glitch canvas, adapted to subdued monochrome styling, mobile visibility, and reduced motion.
- Add one clear ASCII-computer/terminal illustration in the home hero and small decorative ASCII marks around the shared page headings.
- Refine the terminal with subtle window controls, a header, the exact `yerbatr` prompt, a visible blinking cursor, readable command/output grouping, and all current commands in four locales.
- Add restrained reveal, route-entry, hover, focus, and pressed states without an animation dependency.
- Review typography, spacing, alignment, card surfaces, navigation, and footer across all nine routes and four locales.
- Self-host Inter and JetBrains Mono font files with their license notices so the specified typefaces do not rely on a visitor's machine or a third-party font request.
- Preserve the exact static `I make it happen.` tagline, the exact footer signature, factual portfolio content, accessible labels, keyboard support, and Liverpool references only in Beyond Coding and terminal messages.
- Capture actual browser screenshots for the home hero, terminal, projects, Beyond Coding, and mobile home after visual review.

## Non-goals and anti-goals

- No deployment, publication, unrelated repository cleanup, or edits to the unexplained `AGENTS.md` change.
- Create meaningful commits after verified milestones when the Stage 4.5 changes can be isolated from the existing Stage 3/4 work. Push only after confirming the remote and branch; never force push. If the destination is ambiguous or a safe commit scope cannot be isolated, leave the work local and report why.
- No shell execution, added contact service, fabricated content, club branding, copyrighted football assets, excessive glow/gradient, or animation-only content.
- No React Bits runtime dependency; copy and adapt the component source locally.
- No claims of using Unslop, Ponytail, or Humanizer. Any skill/tool usage in the activity record must be evidenced by the actual session.

## Approaches

1. **Official React Bits TS/Tailwind component (selected by the owner):** import the `LetterGlitch-TS-TW` registry source into the existing project and adapt only the settings and integration needed for the hero, reduced-motion behavior, and responsive sizing. It matches the requested component and has no runtime dependencies. Preserve the upstream copyright and complete MIT + Commons Clause license notice in a third-party notices file and identify the adapted source in the component header.
2. **Custom canvas based on the reference:** write a smaller effect with local control and no copied implementation. This would require re-creating the same glyph field and cursor/animation behavior and would not use the selected official component source, so it is not selected.

## Design and implementation decisions

### Letter Glitch

- Vendor the official TypeScript + Tailwind source under `src/components/vendor/LetterGlitch.tsx`; preserve its upstream component API where practical and pass a small, fixed monochrome configuration from the Home page.
- Source verification: fetched `LetterGlitch-TS-TW.json` directly from `https://reactbits.dev/r/LetterGlitch-TS-TW.json` on 2026-12-06. Its component payload is 1,013 lines / 35,230 characters (SHA-256 `e45a687b8d3632724158e9c74d87c7f32a1cf92b1b9e61bca1792f48e3bdfaae`). The registry lists no dependencies.
- Rendering technology: the exported component's visible layer is a WebGL2 canvas using GLSL ES 3 vertex/fragment shaders, texture atlas/state textures, and a draw call. It creates auxiliary 2D canvas contexts only for glyph atlas generation and color probing; they are not a 2D rendering fallback. Upstream returns early if WebGL2, shader linking, or the atlas context is unavailable. Do not design or add a Canvas 2D fallback in this scope.
- Lifecycle: a mount-only `useEffect` creates the renderer, uses `ResizeObserver` for sizing and `IntersectionObserver` plus `document.visibilityState` to pause/wake requestAnimationFrame, and removes event listeners, observers, textures, VAO, program, and the pending animation frame on cleanup. Its DPR is capped at 2 by default. It reads `prefers-reduced-motion` once when the effect mounts; reduced mode suppresses ambient changes, pointer excitation, click bursts, and time progression. The intro reveal can still run unless `intro` is set false. The integration will pass `intro={false}` while reduced motion is enabled and remount when the media preference changes so the upstream mount-time setting is refreshed.
- Use white and grey glyphs on a transparent dark background, moderate density and speed, bounded device pixel ratio, and a responsive full-hero canvas. Keep it visible on mobile beneath a dark readability layer.
- Honour `prefers-reduced-motion`: render a settled field without the intro animation by passing `intro={false}`; upstream also disables ambient changes, pointer excitation, click bursts, and time progression in this mode. Remount the effect when the media preference changes because upstream samples the preference on mount only.
- Pause when the hero is outside the viewport or the document is hidden; resize from `ResizeObserver`; release WebGL resources and listeners on unmount.
- Preserve the upstream MIT + Commons Clause text and copyright notice. The current upstream license permits using modified source as part of an application and prohibits redistributing the component separately. Record the source URL, retrieval date, and source SHA-256. Confirm that no npm dependency was added.

### Typography and ASCII

- Bundle local variable Inter and JetBrains Mono WOFF2 assets for Latin and Cyrillic coverage. Use the system CJK fallback for Simplified Chinese. Include each font's OFL notice and use `font-display: swap`.
- Keep current neutral colors and semantic heading/body hierarchy; make font sizes and line lengths responsive.
- Add an original, aria-hidden ASCII computer/terminal illustration in the hero. Add concise, nonverbal ASCII rule/markers around shared page headings and selected section breaks. Use `font-mono`; allow wrapping or hide secondary marks at narrow widths without changing content order.

### Terminal and motion

- Keep the existing command resolver and translated outputs. Update the prompt string consistently to `yerbatr@portfolio:~$` in every locale. Style output as separate history entries, and show a CSS blinking block cursor only when motion is allowed. Preserve a native input caret and visible focus ring.
- Add a reusable reveal wrapper using IntersectionObserver and CSS classes. It must never keep content hidden if the API is unavailable; reveal once, avoid layout shifts, and become immediate under reduced motion.
- Use CSS entry animation keyed by route, low-amplitude hover/pressed states for project and skill cards, and active/hover/focus navigation states. Keep transitions short, preserve focus visibility, and disable movement under reduced motion.

### Shared route styling

- Refine the existing PageHeading and shared `contentCardClass` pattern instead of replacing the React Router architecture or rebuilding each page independently.
- Apply consistent content widths, heading scale, vertical rhythm, separators, card borders/backgrounds, and footer alignment. Maintain readable contrast and four-locale line wrapping. Keep Liverpool FC text only in Beyond Coding and the `football`/`ynwa` responses.

## Files expected to change

- Create: `src/components/vendor/LetterGlitch.tsx`, `src/components/AsciiAccent.tsx`, `src/components/Reveal.tsx`, `src/hooks/useReducedMotion.ts` (or a similarly small shared hook), `src/assets/fonts/*`, a font license notice, and `docs/third-party-notices.md`.
- Modify: `src/pages/HomePage.tsx`, all page modules and `PageHeading.tsx` as needed, `src/components/InteractiveTerminal.tsx`, `src/data/siteCopy.ts` only if required for decorative data (not tagline value), all four terminal prompt translations, `src/styles.css`, `src/App.tsx` for route-entry transitions, and the existing tests.
- Create or update: visual regression/behavior tests and `docs/ai-evidence/stage-4-5-visual-polish-log.md` with actual decisions, test results, screenshot paths, and remaining limitations.
- Save screenshots under `docs/visual-review/stage-4-5/` for desktop hero, terminal, Projects, Beyond Coding, and mobile Home. Only actual browser captures may be added.

## Acceptance and verification

- The hero contains a visible animated WebGL2 canvas effect on desktop and mobile and shows a settled field with reduced motion enabled. It remains behind readable hero text. If WebGL2 is unavailable, record the upstream limitation rather than substituting a different renderer.
- ASCII accents align and wrap at phone width without horizontal overflow.
- Terminal header, controls, prompt, input cursor, command history, unknown-command handling, `football`, `ynwa`, and `clear` remain accessible and functional in all four languages.
- Reveal, route-entry, hover, active, focus, and pressed states render and reduce to immediate/static behavior when requested.
- All nine pages are reviewed at desktop and mobile widths in all four locales. The exact tagline and footer signature remain unchanged.
- Capture and review the five requested screenshots in a running real browser. Report visual checks only for views actually inspected.
- Run the complete tests, typecheck, production build, `npm audit`, translation parity, all nine route checks, and `git diff --check`. Review the complete diff and preserve existing Stage 1–4 evidence.
- No commit or push may include unrelated existing changes. The working tree already contains Stage 3/4 changes and an unexplained `AGENTS.md` modification; any commit scope must be reviewed before committing. Do not push without a confirmed remote and branch.

## Open implementation work

The owner selected the official Letter Glitch source and approved this design with the source-rendering clarification. The task-by-task implementation plan is in `docs/superpowers/plans/2026-12-06-stage-4-5-visual-polish.md`. The exact ASCII artwork, color/opacity tuning, and card interaction amplitudes are implementation choices within the constraints above.
