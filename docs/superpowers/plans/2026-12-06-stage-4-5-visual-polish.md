# Stage 4.5 — Visual Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Each task ends in verification. Use TDD for behavior and accessibility work.

**Goal:** Complete the approved visual polish for all nine routes and four locales, with the official React Bits WebGL2 Letter Glitch, accessible terminal and motion, responsive typography and ASCII details, and actual screenshot evidence.

**Architecture:** Keep React + Vite + TypeScript, React Router, i18next, Tailwind, and the current page/component structure. Vendor the official Letter Glitch source locally with its license notice; use small local components and CSS for shared visual treatment and motion. Add no runtime dependencies.

**Tech Stack:** React 19, TypeScript, Vite 8, Tailwind 4, React Router 8, i18next/react-i18next, Vitest/Testing Library, CSS, WebGL2.

**Spec:** `docs/superpowers/specs/2026-12-06-stage-4-5-visual-polish-design.md`

## Global Constraints

- Use the exact upstream `LetterGlitch-TS-TW` payload verified from `https://reactbits.dev/r/LetterGlitch-TS-TW.json` on 2026-12-06; it is a 1,013-line, dependency-free WebGL2 component (source SHA-256 recorded in the spec).
- Preserve the React Bits MIT + Commons Clause notice and copyright. Do not add a Canvas 2D fallback; upstream's 2D canvases only build its glyph atlas and color probe.
- Run with the existing project configuration. Do not add an animation or component dependency.
- Preserve exact static `I make it happen.` and `Built with code, coffee & a little bit of football. YNWA.` in every locale, outside translation resources.
- Support `en`, `ru`, `kk`, `zh-CN`; decorative ASCII is aria-hidden and not a substitute for content.
- Preserve safe terminal allowlist and commands. Terminal prompt is `yerbatr@portfolio:~$` in every locale.
- Respect `prefers-reduced-motion`, keyboard use, semantic HTML, visible focus, mobile widths and text contrast.
- Keep Liverpool FC references in Beyond Coding and the terminal Easter eggs only. No football branding assets.
- Do not edit the unexplained `AGENTS.md` change, remove prior evidence, deploy, or force-push.
- The current worktree contains Stage 3/4 code, evidence and documentation changes. Review exact staging scope before any commit. Push only to confirmed `origin/main`; avoid pushing internal assignment/audit evidence.

## Review Focus

- WebGL2 is unavailable or context creation fails: upstream leaves the canvas empty; report the browser limitation, without adding an unrequested 2D renderer.
- The user enables/disables reduced motion after mount: re-key the component when the media preference changes so its mount-only setting is refreshed.
- Reduced motion is enabled at initial load: pass `intro={false}` so the intro does not animate.
- Browser tab/hero becomes hidden while animation is active: ensure upstream `IntersectionObserver` and visibility lifecycle stop and wake the frame loop as intended.
- Russian, Kazakh, or Chinese text changes component width: verify 320–390 px and desktop layouts for overflow, wrap, and readability.

---

### Task 1: Replace the placeholder glyph grid with the official Letter Glitch

**Files:**
- Create: `src/components/vendor/LetterGlitch.tsx` — exact official registry component source.
- Create: `docs/third-party-notices.md` — source URL, retrieval date, SHA-256, copyright and license text.
- Modify: `src/pages/HomePage.tsx`, `src/components/LetterGlitch.tsx` or replace that wrapper, `tests/homeMotion.test.tsx`.
- Test: `tests/homeMotion.test.tsx` and focused production-build/browser checks.

**Interfaces:**
- Upstream component accepts `LetterGlitchProps`, exports `LetterGlitch`, and renders an aria-hidden canvas. Keep the wrapper API narrow and set a fixed monochrome configuration from Home.
- A reduced-motion state controls `intro` and component remount key; no `Canvas2D` fallback is introduced.

- [x] **Step 1: Add failing tests** for hero canvas presence, decorative accessibility, reduced-motion initial configuration/remount behavior, and visible mobile wrapper classes.
- [x] **Step 2: Run focused tests** and confirm the existing span-grid implementation fails the canvas assertions.
- [x] **Step 3: Vendor the exact upstream source** from the verified registry payload and preserve the full license notice. Add only the small integration wrapper and reduced-motion hook needed by Home.
- [x] **Step 4: Run focused tests, typecheck, and build.** Confirm no package manifest/lockfile dependency was added and no `CanvasRenderingContext2D` animation fallback exists.
- [ ] **Step 5: Launch the site and inspect desktop and mobile hero.** Desktop rendering was checked in Edge at 1536×816; carry the mobile viewport and visual reduced-motion checks to Task 5 because the current window-control path is unreliable.

### Task 2: Add local typography and controlled ASCII accents

**Files:**
- Create: local Inter variable WOFF2 subsets, JetBrains Mono variable WOFF2 subsets, corresponding SIL Open Font License notices, and `src/components/AsciiAccent.tsx`.
- Modify: `src/styles.css`, `src/pages/HomePage.tsx`, `src/pages/PageHeading.tsx`, inner page components only as needed.
- Test: `tests/portfolioPages.test.tsx` and any new focused decorative/font asset checks.

**Interfaces:**
- `AsciiAccent` renders only decorative ASCII and sets `aria-hidden="true"`; it accepts a small typed variant for hero vs. section marker.
- CSS font faces define Inter and JetBrains Mono with `font-display: swap`; Simplified Chinese continues to use system CJK fallbacks.

- [x] **Step 1: Add failing tests** for one hero ASCII illustration, decorative semantics, section-heading accents, exact static copy, and bundled font declarations/assets.
- [x] **Step 2: Run focused tests** and confirm missing assets/markup fail.
- [x] **Step 3: Add licensed local font assets and the ASCII component.** Place the computer/terminal art once in Home and concise symbol-only markers in shared headings; reserve space and allow mobile wrapping.
- [x] **Step 4: Run focused tests, typecheck, and build.** Check output asset sizes and successful font requests in the browser.
- [ ] **Step 5: Inspect home and all inner page headings** in desktop and 320–390 px mobile widths; desktop Home/About were inspected, and the integrated route/mobile review is carried to Task 5.

### Task 3: Refine terminal identity, output and cursor

**Files:**
- Modify: `src/components/InteractiveTerminal.tsx`, all four `src/i18n/locales/*.json` files, `src/styles.css`, `tests/terminalUi.test.tsx`, `tests/AppRoutes.test.tsx`.

**Interfaces:**
- Keep `resolveTerminalCommand` unchanged. Update only the prompt presentation to `yerbatr@portfolio:~$` consistently, with a CSS cursor that is hidden/steady when reduced motion is requested.
- Preserve accessible form labels and command history; announce new output without moving focus.

- [x] **Step 1: Add failing tests** for prompt parity, header/control labels, cursor accessibility, output history announcement, and unchanged commands/Easter eggs across all locales.
- [x] **Step 2: Run focused tests** and confirm prompt/cursor expectations fail.
- [x] **Step 3: Update terminal markup, translated prompt values and cursor styles.** Keep the input's native caret and visible keyboard focus ring. Existing prompt translations already matched and were left intact.
- [x] **Step 4: Run terminal and locale tests, typecheck, and build.**
- [ ] **Step 5: Inspect the terminal in browser** at desktop/mobile widths and all locale values; carry viewport and interactive browser checks to Task 5 because reliable window resizing/navigation is unavailable.

### Task 4: Add restrained reveal, route and card interactions

**Files:**
- Create: `src/components/Reveal.tsx`, `src/hooks/useReducedMotion.ts` if not created in Task 1.
- Modify: `src/App.tsx`, `src/styles.css`, shared page classes, `src/pages/ProjectsPage.tsx`, `src/pages/SkillsPage.tsx`, and page integration tests.
- Test: `tests/homeMotion.test.tsx`, `tests/portfolioPages.test.tsx`, `tests/AppRoutes.test.tsx`.

**Interfaces:**
- `Reveal` is a wrapper with a fallback that leaves content visible if IntersectionObserver is missing. It reveals once and never changes layout dimensions.
- Route entry animation is keyed by pathname and disabled by reduced motion. Card hover and pressed feedback use CSS transitions and remain keyboard-visible.

- [x] **Step 1: Add failing tests** for reveal behavior with/without IntersectionObserver, immediate behavior for reduced motion, and route/card state classes.
- [x] **Step 2: Run focused tests** and confirm they fail.
- [x] **Step 3: Implement one-shot reveal, route-entry, hover, focus and pressed states** using CSS and the existing React Router; do not add a motion library.
- [x] **Step 4: Run focused tests, typecheck, and build.**
- [ ] **Step 5: Inspect all nine routes** at desktop and mobile widths; test each locale for wrapping, overflow, visual hierarchy, nav active state, footer placement and consistent cards. Carry this integrated browser pass to Task 5; only Home and About have been visually inspected at desktop width so far.

### Task 5: Visual verification, evidence, and release hygiene

**Files:**
- Create: `docs/visual-review/stage-4-5/` screenshots for desktop Home hero, Home terminal, Projects, Beyond Coding, and mobile Home.
- Create/update: `docs/ai-evidence/stage-4-5-visual-polish-log.md` with actual implementation, source verification, browser observations, screenshots, and test results.
- Do not modify: `AGENTS.md` or existing Stage 1–4 evidence unless a directly necessary correction is documented.

- [ ] **Step 1: Run complete automated suite, typecheck, production build, `npm audit`, locale-key parity, and local route checks.** Record actual output.
- [ ] **Step 2: Inspect visual states in the actual running browser** and save the five requested screenshots at useful dimensions. Verify canvas animation, ASCII, terminal, typing, reveals, route transitions, hover states, mobile overflow, four languages, and reduced motion.
- [ ] **Step 3: Review complete tracked and untracked diff.** Do not stage `AGENTS.md`, private assignment audit content, or generated `dist/` files.
- [ ] **Step 4: Commit only a reviewed scope** after verifying the working tree and ensuring existing Stage 3/4 changes are not accidentally omitted or misrepresented. Confirm `origin/main` remains the destination before any push; never force-push.
- [ ] **Step 5: Report** completed/partial/missing visuals, exact changed files, screenshot evidence, tests, typecheck, build, audit, unresolved issues, and exact copy invariants. Stop before deployment.
