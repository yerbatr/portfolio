# Stage 2 test and verification results

**Stage:** 2 — Project Foundation  
**Date:** 2026-12-06  
**Environment:** Windows, Node.js v24.13.0, npm 11.8.0

## Automated test results

Final command: `npm test -- --reporter=dot`  
Result: **PASS — 4 test files, 19 tests passed, 0 failed.**

| ID | Requirement checked | Test | Result |
|---|---|---|---|
| FND-01 | Each required route renders its translated heading | `tests/AppRoutes.test.tsx` parameterized route test (9 paths) | Passed |
| FND-02 | Unknown paths show a useful not-found page | `tests/AppRoutes.test.tsx` | Passed |
| FND-03 | Page title and description reflect the current route and locale | `tests/AppRoutes.test.tsx` | Passed |
| FND-04 | Language selection updates content, HTML `lang`, and local storage | `tests/AppRoutes.test.tsx` | Passed |
| FND-05 | Approved Liverpool FC footer signature stays exact in all four locales | `tests/AppRoutes.test.tsx` | Passed |
| FND-06 | Mobile navigation announces and toggles open/closed state | `tests/AppRoutes.test.tsx` | Passed |
| FND-07 | Skip link receives the first keyboard focus and the mobile menu navigates to a route | `tests/AppRoutes.test.tsx` | Passed |
| FND-08 | English, Russian, Kazakh, and Simplified Chinese have matching translation keys | `tests/i18n.test.ts` | Passed |
| FND-09 | Missing/unsupported locale defaults to English; supported locale is retained | `tests/i18n.test.ts` | Passed |
| FND-10 | Reduced-motion preference reduces transitions, animation, and smooth scrolling | `tests/accessibility.test.ts` | Passed |
| FND-11 | Static hosting preserves existing files/directories and falls back to `index.html` | `tests/static-hosting.test.ts` | Passed |

Final command: `npm run typecheck`  
Result: **PASS — TypeScript reported no errors.**

Final command: `npm run build`  
Result: **PASS — Vite 8.4.1 generated `dist/index.html`, CSS, JavaScript, and copied `.htaccess`.** The build script runs type checking first.

## Static preview check

Started `npm run preview -- --port 4173 --strictPort`, then used Node `fetch` against the local preview:

- All nine required paths (`/`, `/about`, `/education`, `/experience`, `/skills`, `/projects`, `/achievements`, `/beyond-coding`, `/contact`) returned HTTP 200.
- Both generated CSS and JavaScript assets returned HTTP 200.
- `dist/.htaccess` existed.

This is a local Vite preview check. It does not prove Apache rewrite behavior or a public InfinityFree deployment.

## Dependency check

`npm install` added 134 packages and reported 0 vulnerabilities across 141 audited packages. `npm install --package-lock-only` confirmed the lockfile was up to date and also reported 0 vulnerabilities.

## Test-driven changes and corrections

- The initial route smoke test failed because `src/App` did not exist; the route shell was then implemented and the route tests passed.
- The initial localization metadata check exposed the missing localized description update; `FoundationPage` now updates the page title and description when route or locale changes.
- Moving the fixed footer signature into translation resources first caused the expected missing-key failure; adding the exact required signature to all four locale files made the footer test pass without hardcoding it in the component.
- One keyboard-navigation test initially queried a hidden mobile menu before opening it. The test now opens the menu before locating its route link; no application change was needed for this test failure.
- TypeScript initially reported an unused i18n binding and an obsolete i18next initialization option. Both were corrected and type checking passed.

## Not tested in Stage 2

- Physical phone/tablet layout, cross-browser behavior, screen-reader review, and real-browser reduced-motion behavior.
- Direct route refresh on InfinityFree, hosted HTTPS, public links, and all production page content.
- Manual review by another person.
- Terminal commands, Copy Email, project-link checks, or full-page translation completeness; those belong to later stages.

Do not interpret these pending checks as passed.
