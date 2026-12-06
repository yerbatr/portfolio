# Stage 2 implementation activity record

This is a contemporaneous work log, not the final `03_AI_Evidence.pdf`. It records the actual Stage 2 prompts, choices, corrections, and verification. Later meaningful exchanges should be added with their exact prompt/response and actual tool/model/date when visible; earlier exchanges must not be reconstructed.

## Exchange 1 — Stage 2 approval and implementation direction

**Date:** 2026-12-06  
**Tool/model:** Codex; GPT-6 was visible in the session instructions.  
**User prompt (verbatim):**

> Stage 1 approved. Proceed to Stage 2 — Project Foundation.
>
> Use the existing implementation plan and design specification as the source of truth.
>
> Implementation approach:
>
> - Build incrementally, one logical feature at a time.
> - Use React + Vite + TypeScript.
> - Use Tailwind CSS, React Router with BrowserRouter, and i18next.
> - Keep clean URL paths and prepare the Apache `.htaccess` fallback for InfinityFree.
> - Implement all four languages: English, Russian, Kazakh, and Simplified Chinese.
> - Preserve the approved dark monochrome design and subtle Liverpool FC references.
> - Use PlantUML for all UML diagrams.
>
> Prioritize a working, maintainable application over unnecessary visual complexity.
>
> Do not skip assignment requirements or fabricate evidence. Keep a record of actual implementation decisions, AI interactions, and test results.
>
> At the end of Stage 2, report changed files, build results, unresolved issues, and the next steps. Do not proceed beyond Stage 2 without reporting its completion.

**Implementation record:** Built the React/Vite/TypeScript foundation, shared route shell, four-language navigation, mobile menu, metadata updates, reduced-motion baseline, and `.htaccess` fallback. The Stage 2 test and build evidence is in `docs/testing/stage-2-results.md`.

## Decisions made from inspected requirements

- Work in the approved current workspace after the user selected it; retained the Stage 1 plan/spec documents.
- Environment was Node.js v24.13.0/npm 11.8.0. Selected Vite 8.4.1, React 19.3.1, React Router 8.5.3, Tailwind CSS 4.3.5, i18next 27.2.11, react-i18next 18.0.3, and Lucide React 1.88.0 from the current npm registry. Test dependencies were added to cover routes, locales, accessibility rules, and hosting configuration. The lockfile pins resolved package versions.
- Tailwind v4 uses its first-party Vite plugin and CSS import. React Router's declarative BrowserRouter setup uses the `react-router` package.
- The footer keeps the exact instruction from `AGENTS.md`: `Built with code, coffee & a little bit of football. YNWA.`
- The exact footer signature is stored as a translation key with identical text in all four locale resources, so UI text remains data-driven while honoring `AGENTS.md`.
- The simulated home/section page shells contain translated placeholders only. Full page content and the terminal remain assigned to Stage 3.
- No project-specific facts, achievements, user test results, or deployment facts were added.

## Test-driven development notes

- The route-shell test was run before `src/App.tsx` existed and failed at module resolution, as expected for the missing implementation. It passed after route components were added.
- A localization-metadata test was run with the behavior omitted and failed because the Russian description remained English. The metadata update was restored and the full suite passed.
- A mobile navigation test first failed because its query targeted the menu while the menu was closed; the test now opens the menu before selecting a route.
- Full commands and outputs are summarized in `docs/testing/stage-2-results.md`.

## Next AI evidence to capture

Continue recording actual interactions for implementation, testing, debugging, refactoring, and review. The six-exchange requirement is not yet complete; this Stage 2 record is one actual implementation exchange, not a claim that all required evidence exists.
