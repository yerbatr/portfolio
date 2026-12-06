# Stage 4 requirements-to-tests traceability

Status labels distinguish automated evidence from browser-only review. Automated results below were run on 2026-12-06 in the project workspace. `npm test` passed 56 tests across 9 files after the Stage 4 fixes.

| ID | Requirement | Evidence / test | Status |
| --- | --- | --- | --- |
| AT-01 | All nine required routes render | `tests/AppRoutes.test.tsx`, parameterized route cases for `/`, `/about`, `/education`, `/experience`, `/skills`, `/projects`, `/achievements`, `/beyond-coding`, `/contact` | Pass, automated |
| AT-02 | Unknown routes show a not-found page | `tests/AppRoutes.test.tsx` — unknown path | Pass, automated |
| AT-03 | Route metadata updates | `tests/AppRoutes.test.tsx` — title and description | Pass, automated |
| AT-04 | Language selection updates page and persists | `tests/AppRoutes.test.tsx` — language, local storage, document `lang` and metadata | Pass, automated |
| AT-05 | Four locale resource trees have matching keys | `tests/i18n.test.ts` | Pass, automated |
| AT-06 | Exact `I make it happen.` tagline remains unchanged and outside i18next resources | `tests/portfolioPages.test.tsx`; `src/data/siteCopy.ts` | Pass, automated, all four locales |
| AT-07 | Approved footer signature remains unchanged across locales | `tests/AppRoutes.test.tsx` — all four locales | Pass, automated |
| AT-08 | Mobile navigation exposes state and can be operated | `tests/AppRoutes.test.tsx` — open, close, focus order and route selection | Pass, automated DOM test; no physical keyboard/browser pass claimed |
| AT-09 | User-facing project descriptions match audited repository features | `tests/portfolioPages.test.tsx`; repository HEADs and READMEs checked during Stage 4; fictional room schedules now disclosed in all locale descriptions | Pass, content audit; live repo content can change |
| AT-10 | External project URLs and safe new-window attributes are correct | `tests/portfolioPages.test.tsx` | Pass, automated DOM test |
| AT-11 | Contact links and no-fake-form behavior | `tests/portfolioPages.test.tsx` | Pass, automated DOM test |
| AT-12 | Achievements are not fabricated; skill levels are not invented | `tests/portfolioPages.test.tsx` — achievements and skill names | Pass, automated DOM test |
| AT-13 | Terminal allowlist accepts documented commands, trims input and rejects shell-like input | `tests/terminal.test.ts` | Pass, automated; no OS command execution path |
| AT-14 | Terminal UI presents help, data-driven output, keyboard submission, football/YNWA in all locales, unknown response and clear | `tests/terminalUi.test.tsx` | Pass, automated DOM test |
| AT-15 | Copy Email success and failure states are handled | `tests/copyEmail.test.tsx` | Pass, clipboard API mocked; real browser clipboard permission not verified |
| AT-16 | Letter Glitch changes when motion is allowed and remains static for reduced motion | `tests/homeMotion.test.tsx` | Pass, fake-timer and `matchMedia` tests; real rendering performance not profiled |
| AT-17 | Typewriter presents full line with reduced motion | `tests/homeMotion.test.tsx` | Pass, automated DOM test |
| AT-18 | Small muted text meets normal-text contrast | Regression assertion in `tests/portfolioPages.test.tsx`; `text-neutral-400` on #090909 / #0c0c0c calculates above 7.7:1 | Pass, class/contrast calculation; full-page contrast scan pending |
| AT-19 | Production type checking, build and dependency advisories | `npm run typecheck`, `npm run build`, `npm audit` | Pass; audit reports 0 vulnerabilities |
| AT-20 | Apache fallback preserves files/directories and is included in Vite output | `tests/static-hosting.test.ts`; `public/.htaccess`; production build output inspection | Pass, configuration/artifact only; InfinityFree HTTP route behavior not tested |
| AT-21 | Whitespace and patch hygiene | `git diff --check` | Pass; Git reported expected LF/CRLF working-copy notices |
| AT-22 | Privacy and secret scan | workspace file-name and secret-pattern searches; reviewed portfolio data for GPA, phone, home address, IDs and credentials | Pass for reviewed working tree; public deployment not reviewed |
| MT-01 | All nine pages at desktop and mobile sizes, layout overflow and link behavior | See second-person checklist | Pending; one narrow-window Projects-page observation only |
| MT-02 | Visual contrast, keyboard operation, screen reader labels and reduced-motion behavior in real browsers | See second-person checklist | Pending second-person/browser review |
| MT-03 | Live clipboard permission and actual outbound link destinations | See second-person checklist | Pending; automated href checks only |
| MT-04 | Clean routes return the SPA on InfinityFree | See second-person checklist | Pending; `.htaccess` is prepared, public host not tested |

## Limitations

- The automated test environment is jsdom. It cannot establish visual layout, real focus appearance, screen-reader announcements, browser clipboard permissions, frame rate, or InfinityFree rewrite behavior.
- Local Vite production preview returned HTTP 200 and the SPA root document for each of the nine clean paths. Vite preview does not execute Apache rewrite rules and does not verify InfinityFree behavior.
- The computer-use browser host was unavailable during the full viewport review. One narrow-width Edge snapshot showed the Projects page and its menu/cards; this is not a nine-route desktop/mobile review.
- LinkedIn blocked automated HTTP inspection. This is inconclusive rather than a broken-link result.
